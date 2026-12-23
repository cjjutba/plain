import { act, renderHook } from "@testing-library/react";
import { expect, test } from "vitest";

import { addItem, dropItems, patchItems, restoreItems, useSavedList } from "@/lib/use-saved-list";

/*
 * Random changes against a small server that answers late, in any order, and
 * fails now and then. Once all is quiet the list shows what the server has.
 * A run that fails names its seed, so it can be played again.
 */
type Row = { id: string; name: string; /** The same through every id it gets. */ who: string };
type Save = { creates?: boolean; reach: () => void; answer: () => void };

/** A small seeded random, so every run is the same. */
function dice(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

const shown = (rows: Row[]) => rows.map((row) => `${row.who} ${row.id} ${row.name}`).sort();

async function play(seed: number) {
  const next = dice(seed);
  const pick = <T,>(all: T[]) => all[Math.floor(next() * all.length)];
  let server: Row[] = ["a", "b", "c", "d"].map((id) => ({ id, name: id, who: id }));
  let made = 0;
  const { result, rerender, unmount } = renderHook(({ rows }) => useSavedList<Row>({ defaultItems: rows }), { initialProps: { rows: server }, reactStrictMode: seed % 2 === 0 });

  const waiting: Save[] = [];
  const all: Promise<unknown>[] = [];
  const deleted: { ids: string[]; before: Row[] }[] = [];
  /** A save that waits until the server gets to it, and then until its answer is back. */
  const save = (work: () => unknown, creates?: boolean) =>
    new Promise((yes, no) => {
      const fails = next() < 0.3;
      let value: unknown;
      let reached = false;
      const reach = () => {
        if (!reached && !fails) value = work();
        reached = true;
      };
      waiting.push({ creates, reach, answer: () => (reach(), fails ? no(new Error("500")) : yes(value)) });
    });

  const { change } = result.current;
  const steps = [
    function add() {
      const row = { id: `new${++made}`, name: "new", who: `new${made}` };
      const work = () => ((server = [{ ...row, id: `s${++made}` }, ...server]), { id: server[0].id });
      return change({ ids: [row.id], creates: true, apply: addItem(row), save: () => save(work, true) as Promise<Row> });
    },
    function rename() {
      const row = pick(result.current.current());
      if (!row) return;
      const name = `v${++made}`;
      return change({ ids: [row.id], apply: patchItems<Row>([row.id], { name }), save: (now) => save(() => (server = server.map((r) => (r.id === now(row.id) ? { ...r, name } : r)))) });
    },
    function remove() {
      const before = result.current.current();
      if (!before.length) return;
      const ids = [...new Set([pick(before).id, pick(before).id])];
      deleted.push({ ids, before });
      return change({ ids, apply: dropItems<Row>(ids), save: (now) => save(() => (server = server.filter((r) => !ids.map(now).includes(r.id)))) });
    },
    function undo() {
      const gone = deleted.pop();
      if (!gone) return;
      const { ids, before } = gone;
      const renews = next() < 0.5;
      const work = (now: (id: string) => string) =>
        ids.map((id) => {
          const has = server.find((r) => r.id === now(id));
          if (has) return has;
          const row = { ...before.find((r) => r.id === id)!, id: renews ? `s${++made}` : now(id) };
          server = [...server, row];
          return row;
        });
      return change({ ids, creates: true, apply: restoreItems(ids, before), save: (now) => save(() => work(now), true) as Promise<Row[]> });
    },
  ];
  const answer = () => {
    const one = pick(waiting);
    if (!one) return;
    one.reach();
    if (next() < 0.7) waiting.splice(waiting.indexOf(one), 1)[0].answer();
  };

  for (let turn = 0; turn < 24; turn++) {
    await act(async () => {
      for (let n = next() < 0.3 ? 2 : 1; n > 0; n--) {
        if (next() < 0.6) all.push(Promise.resolve(pick(steps)()));
        else answer();
      }
    });
    const rows = result.current.items;
    expect(new Set(rows.map((r) => r.who)).size, `seed ${seed}: an item shows twice`).toBe(rows.length);
    expect(new Set(rows.map((r) => result.current.keyOf(r.id))).size, `seed ${seed}: two items share a key`).toBe(rows.length);
    /* New data now and then. Not while an item is being made, as only its answer tells which one it is. */
    if (!waiting.some((one) => one.creates) && next() < 0.5) rerender({ rows: structuredClone(server) });
  }
  while (waiting.length) await act(async () => waiting.splice(Math.floor(next() * waiting.length), 1)[0].answer());
  await act(async () => void (await Promise.all(all)));
  expect(shown(result.current.items), `seed ${seed}`).toEqual(shown(server));
  unmount();
}

/*
 * Every bug planted in the hook that 1000 seeds found, the first 100 found too,
 * the rarest at seed 46. Set SEEDS to sweep more:
 * `SEEDS=1000 pnpm vitest run use-saved-list-random`. Ten seeds a test, so a
 * busy machine has the whole timeout for each ten.
 */
const SEEDS = Number(process.env.SEEDS) || 100;
const runs = Array.from({ length: Math.ceil(SEEDS / 10) }, (_, n) => ({ first: n * 10 + 1, last: Math.min(n * 10 + 10, SEEDS) }));

test.each(runs)("whatever order saves finish in, the list ends as the server has it (seeds $first to $last)", async ({ first, last }) => {
  for (let seed = first; seed <= last; seed++) await play(seed);
});
