import { useState } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { Board, moveCard, type BoardCard } from "@/components/blocks/board";
import { BoardScreen } from "@/components/screens/board-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

/*
 * The moves a board sends against a small server that gets to them late, in any
 * order, and fails now and then. Once all is quiet the board, the server and an
 * app that keeps its own cards have the same order. A run that fails names its
 * seed, so it can be played again.
 */
type Move = (id: string, column: string, before: string | null) => Promise<void>;
type Save = { adds: boolean; reach: () => void; answer: () => void };

const COLUMNS = [
  { id: "open", title: "Open" },
  { id: "progress", title: "In progress" },
  { id: "done", title: "Done" },
];
const start = (ids: string, column = "open") => [...ids].map((id) => ({ id, title: id, column }));
const order = (cards: BoardCard[]) => COLUMNS.map((c) => cards.filter((card) => card.column === c.id).map((card) => card.title).join("")).join("|");
const shown = () =>
  COLUMNS.map((c) => [...screen.getByRole("region", { name: c.title }).querySelectorAll("[data-open]")].map((card) => card.textContent).join("")).join("|");
const add = async (column: string, title: string) => {
  fireEvent.click(screen.getByRole("button", { name: `Add to ${column}` }));
  const box = screen.getByRole("textbox", { name: `New card in ${column}` });
  fireEvent.change(box, { target: { value: title } });
  await act(async () => void fireEvent.submit(box));
  await act(async () => void fireEvent.keyDown(box, { key: "Escape" }));
};
const press = (card: string, key: string) => act(async () => void fireEvent.keyDown(screen.getByRole("button", { name: card }), { key: `Arrow${key}`, altKey: true }));

function makeServer(cards: BoardCard[], fails: () => boolean = () => false) {
  /** Waits until the server gets to it, and then until its answer is back. */
  const late = <T,>(work: () => T, adds = false) =>
    new Promise<T>((yes, no) => {
      const failed = fails();
      let value: T;
      let reached = false;
      const reach = () => {
        if (!reached && !failed) value = work();
        reached = true;
      };
      server.waiting.push({ adds, reach, answer: () => (reach(), (server.failed ||= failed), failed ? no(new Error("500")) : yes(value)) });
    });
  const server = {
    cards,
    failed: false,
    waiting: [] as Save[],
    save: ((id, column, before) => late(() => void (server.cards = moveCard(server.cards, id, column, before)))) as Move,
    /* A new card goes to the top, as on the board. */
    add: (column: string, title: string) => late(() => ((server.cards = [{ id: `saved-${title}`, title, column }, ...server.cards]), { id: `saved-${title}` }), true),
  };
  return server;
}
type Server = ReturnType<typeof makeServer>;

/** Ways to use the board. `own` is the list of an app that keeps the cards itself. */
const APPS: Record<string, (props: { server: Server; own: { cards?: BoardCard[] } }) => React.ReactNode> = {
  "a board that keeps the cards": function Kept({ server }) {
    const [cards] = useState(server.cards);
    return <Board columns={COLUMNS} defaultCards={cards} onMove={server.save} onAdd={server.add} />;
  },
  "your own cards, moved at once": function Now({ server, own }) {
    const [cards, setCards] = useState(server.cards);
    own.cards = cards;
    const move: Move = async (id, column, before) => {
      setCards((all) => moveCard(all, id, column, before));
      try {
        await server.save(id, column, before);
      } finally {
        /* After a failure it reads its list again, and once more for each move that was on its way then. */
        if (server.failed) setCards(server.cards);
      }
    };
    return <Board columns={COLUMNS} cards={cards} onMove={move} />;
  },
  "your own cards, moved once saved": function Later({ server, own }) {
    const [cards, setCards] = useState(server.cards);
    own.cards = cards;
    const move: Move = async (id, column, before) => {
      await server.save(id, column, before);
      setCards((all) => moveCard(all, id, column, before));
    };
    return <Board columns={COLUMNS} cards={cards} onMove={move} />;
  },
  "the board screen": function Screen({ server }) {
    const [issues] = useState(() => server.cards.map((card) => ({ id: card.id, title: card.title, status: card.column as "open", assignee: "Ana Cruz", updated: "2026-01-02" })));
    return (
      <TooltipProvider>
        <BoardScreen defaultIssues={issues} onMove={server.save} onCreate={(issue) => server.add(issue.status, issue.title)} />
      </TooltipProvider>
    );
  },
};

test.each(Object.keys(APPS))("three quick moves are saved in the order the board shows: %s", async (name) => {
  const App = APPS[name];
  const server = makeServer(start("ABCDE"));
  render(<App server={server} own={{}} />);
  await press("B", "Down");
  await press("B", "Up");
  await press("A", "Down");
  while (server.waiting.length) await act(async () => server.waiting.shift()!.answer());
  expect(shown()).toBe("BACDE||");
  expect(order(server.cards)).toBe("BACDE||");
});

test("a card that was just added stays where you moved it while another column still saves", async () => {
  const App = APPS["a board that keeps the cards"];
  const server = makeServer([...start("A"), ...start("XY", "done")]);
  render(<App server={server} own={{}} />);
  await press("Y", "Up");
  await add("Open", "N");
  await act(async () => server.waiting.pop()!.answer());
  await press("N", "Right");
  await act(async () => server.waiting.pop()!.answer());
  expect(shown()).toBe("A|N|YX");
  await act(async () => server.waiting.pop()!.answer());
  expect(shown()).toBe("A|N|YX");
  expect(order(server.cards)).toBe("A|N|YX");
});

test("a move that waited calls the newest onMove, so your list keeps the moves before it", async () => {
  const saves: (() => void)[] = [];
  function App() {
    const [cards, setCards] = useState<BoardCard[]>(start("ABCDEF"));
    return (
      <Board
        columns={COLUMNS}
        cards={cards}
        onMove={(id, column, before) => {
          setCards(moveCard(cards, id, column, before));
          return new Promise<void>((yes) => saves.push(yes));
        }}
      />
    );
  }
  render(<App />);
  for (const card of "BDF") await press(card, "Up");
  while (saves.length) await act(async () => saves.shift()!());
  expect(shown()).toBe("BADCFE||");
});

/** A small seeded random, so every run is the same. */
function dice(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

async function play(name: string, seed: number, failing: boolean) {
  const next = dice(seed);
  const pick = <T,>(all: T[]) => all[Math.floor(next() * all.length)];
  const App = APPS[name];
  const server = makeServer([...start("ABCD"), ...start("EF", "progress")], () => failing && next() < 0.3);
  const own: { cards?: BoardCard[] } = {};
  render(<App server={server} own={own} />);
  const log: string[] = [];
  const cards = [..."ABCDEF"];
  for (let turn = 0; turn < 14; turn++) {
    const save = pick(server.waiting);
    if (save && next() < 0.4) {
      await act(async () => {
        save.reach();
        if (next() < 0.7) server.waiting.splice(server.waiting.indexOf(save), 1)[0].answer();
      });
    } else if (!own.cards && next() < 0.2 && !server.waiting.some((one) => one.adds)) {
      /* One at a time, as two new cards on their way can reach the server in any order. */
      const [column, title] = [pick(COLUMNS).title, "UVWXYZabcdefgh"[cards.length - 6]];
      cards.push(title);
      log.push(`${title}+${column}`);
      await add(column, title);
    } else {
      const [card, key] = [pick(cards.filter((title) => screen.queryByRole("button", { name: title }))), pick(["Up", "Down", "Up", "Down", "Left", "Right"])];
      log.push(card + key);
      await press(card, key);
    }
  }
  while (server.waiting.length) await act(async () => server.waiting.splice(Math.floor(next() * server.waiting.length), 1)[0].answer());
  const run = `seed ${seed}, ${log.join(" ")}`;
  expect(order(server.cards), `the server, ${run}`).toBe(shown());
  if (own.cards) expect(order(own.cards), `the app, ${run}`).toBe(shown());
  cleanup();
}

/* Set SEEDS to sweep more: `SEEDS=300 pnpm vitest run board-saves`. */
const SEEDS = Number(process.env.SEEDS) || 10;
const ways = Object.keys(APPS).flatMap((name) => [false, true].map((failing) => ({ name, failing })));

test.each(ways)("whatever order saves finish in, the board and the server agree: $name, some saves fail: $failing", { timeout: SEEDS * 1500 }, async ({ name, failing }) => {
  for (let seed = 1; seed <= SEEDS; seed++) await play(name, seed, failing);
});
