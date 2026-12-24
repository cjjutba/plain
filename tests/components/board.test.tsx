import { useState } from "react";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";

import { Board, moveCard, type BoardCard } from "@/components/blocks/board";
import { Toaster } from "@/components/ui/toast";

const COLUMNS = [
  { id: "a", title: "Now" },
  { id: "b", title: "Next" },
  { id: "c", title: "Later" },
];
const CARDS: BoardCard[] = [
  { id: "1", column: "a", title: "One" },
  { id: "2", column: "b", title: "Two" },
];
const column = (name: string) => within(screen.getByRole("region", { name }));
const press = (card: string, key: string) => fireEvent.keyDown(screen.getByRole("button", { name: card }), { key, altKey: true });

const { crypto } = globalThis;
afterEach(() => void vi.stubGlobal("crypto", crypto));

test("a board with no data shows no cards and no columns", () => {
  render(<Board />);
  expect(document.body.textContent).toContain("No columns yet");
  render(<Board columns={COLUMNS} />);
  expect(screen.getAllByText("Nothing here")).toHaveLength(3);
  expect(screen.queryByRole("button")).toBeNull();
});

test("the plus and the move menu show only when the app can save", () => {
  const { rerender } = render(<Board columns={COLUMNS} defaultCards={CARDS} onMove={() => {}} />);
  expect(screen.queryByRole("button", { name: "Add to Now" })).toBeNull();
  expect(screen.getByRole("button", { name: "Move One" })).toBeTruthy();
  rerender(<Board columns={COLUMNS} defaultCards={CARDS} onAdd={() => {}} />);
  expect(screen.getByRole("button", { name: "Add to Now" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Move One" })).toBeNull();
});

test("a move that fails goes back and says so", async () => {
  render(
    <>
      <Board columns={COLUMNS} defaultCards={CARDS} onMove={async () => ({ error: "Next is closed." })} />
      <Toaster />
    </>,
  );
  press("One", "ArrowRight");
  expect(column("Next").getByText("One")).toBeTruthy();
  await screen.findByText("Next is closed.");
  expect(column("Now").getByText("One")).toBeTruthy();
});

test("an older move that fails leaves the newer one alone", async () => {
  let fail!: (why: Error) => void;
  const onMove = vi.fn().mockReturnValueOnce(new Promise((_, no) => (fail = no))).mockResolvedValue(undefined);
  render(<Board columns={COLUMNS} defaultCards={CARDS} onMove={onMove} />);
  press("One", "ArrowRight");
  press("One", "ArrowRight");
  await act(async () => fail(new Error("500")));
  await waitFor(() => expect(onMove).toHaveBeenCalledTimes(2));
  expect(column("Later").getByText("One")).toBeTruthy();
  expect(screen.queryByText(/not moved/)).toBeNull();
});

test("a new card gets the server's id, also on plain http", async () => {
  vi.stubGlobal("crypto", {});
  const user = userEvent.setup();
  const onMove = vi.fn();
  render(<Board columns={COLUMNS} defaultCards={CARDS} onMove={onMove} onAdd={async () => ({ id: "srv-3" })} />);
  await user.click(screen.getByRole("button", { name: "Add to Now" }));
  await user.keyboard("Three{Enter}");
  await waitFor(() => expect(screen.getByText("Three").closest("[data-card]")?.getAttribute("data-card")).toBe("srv-3"));
  press("Three", "ArrowRight");
  await waitFor(() => expect(onMove).toHaveBeenCalledWith("srv-3", "b", "2"));
});

test("a card that was not saved leaves the board and its title comes back", async () => {
  const user = userEvent.setup();
  render(
    <Board
      columns={COLUMNS}
      onAdd={async () => {
        throw new Error("500");
      }}
    />,
  );
  await user.click(screen.getByRole("button", { name: "Add to Now" }));
  await user.keyboard("Three{Enter}");
  await waitFor(() => expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("Three"));
  expect(document.querySelector("[data-card]")).toBeNull();
});

test("with only onChange it hands over the whole list, and new data shows", async () => {
  const onChange = vi.fn();
  const { rerender } = render(<Board columns={COLUMNS} defaultCards={CARDS} onChange={onChange} />);
  press("One", "ArrowRight");
  await waitFor(() => expect(onChange).toHaveBeenCalledWith([{ ...CARDS[0], column: "b" }, CARDS[1]]));
  rerender(<Board columns={COLUMNS} defaultCards={[...CARDS, { id: "9", column: "c", title: "Fresh" }]} onChange={onChange} />);
  expect(column("Later").getByText("Fresh")).toBeTruthy();
});

test("Escape drops a dragged card where it was", async () => {
  document.elementFromPoint ??= () => null;
  const onMove = vi.fn();
  render(<Board columns={COLUMNS} defaultCards={CARDS} onMove={onMove} />);
  const card = screen.getByText("One");
  fireEvent.pointerDown(card, { button: 0, pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerMove(window, { pointerId: 1, clientX: 30, clientY: 0 });
  await waitFor(() => expect(document.querySelector("[data-dragging]")).toBeTruthy());
  fireEvent.keyDown(window, { key: "Escape" });
  expect(document.querySelector("[data-dragging]")).toBeNull();
  /* The button comes up, and the click that follows goes nowhere. */
  fireEvent.pointerUp(window, { pointerId: 1 });
  await new Promise((done) => setTimeout(done, 1));
  expect(onMove).not.toHaveBeenCalled();
});

test("with cards and onChange, a new card shows once it is saved", async () => {
  const user = userEvent.setup();
  function App() {
    const [cards, setCards] = useState(CARDS);
    return <Board columns={COLUMNS} cards={cards} onChange={setCards} onMove={async () => {}} onAdd={async (column, title) => ({ id: "srv", column, title })} />;
  }
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Add to Now" }));
  await user.keyboard("Fresh{Enter}");
  expect(await column("Now").findByRole("button", { name: "Fresh" })).toBeTruthy();
});

test("the columns sit right under the title of the page", () => {
  render(<Board columns={COLUMNS} />);
  expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual(["Now", "Next", "Later"]);
});

test("a move above a card that has left the column since is saved above the next one", async () => {
  const saves: (() => void)[] = [];
  const onMove = vi.fn<(id: string, column: string, before: string | null) => Promise<void>>(() => new Promise<void>((yes) => saves.push(yes)));
  const cards = ["One", "Two", "Three"].map((title) => ({ id: title, column: "a", title }));
  render(<Board columns={COLUMNS} defaultCards={cards} onMove={onMove} />);
  press("Three", "ArrowUp");
  press("Three", "ArrowUp");
  press("One", "ArrowRight");
  for (let n = 0; n < 3; n++) await act(async () => saves.forEach((save) => save()));
  expect(column("Now").getAllByRole("button", { name: /^(Two|Three)$/ }).map((card) => card.textContent)).toEqual(["Three", "Two"]);
  const last = onMove.mock.calls.filter(([id]) => id === "Three").at(-1);
  expect(last).toEqual(["Three", "a", "Two"]);
});

test("a move is never saved above a card that your server has not made yet", async () => {
  const user = userEvent.setup();
  const saves: (() => void)[] = [];
  const onMove = vi.fn<(id: string, column: string, before: string | null) => Promise<void>>(() => new Promise<void>((yes) => saves.push(yes)));
  const cards = ["One", "Two"].map((title) => ({ id: title, column: "a", title }));
  render(<Board columns={COLUMNS} defaultCards={cards} onMove={onMove} onAdd={() => new Promise<never>(() => {})} />);
  press("Two", "ArrowUp");
  press("Two", "ArrowRight");
  press("Two", "ArrowLeft");
  press("One", "ArrowRight");
  await user.click(screen.getByRole("button", { name: "Add to Now" }));
  await user.keyboard("Fresh{Enter}");
  press("Fresh", "ArrowDown");
  for (let n = 0; n < 4; n++) await act(async () => saves.forEach((save) => save()));
  const moves = onMove.mock.calls.filter(([id]) => id === "Two");
  expect(moves).toEqual([["Two", "a", "One"], ["Two", "b", null], ["Two", "a", null]]);
});

test("with your own cards, a card stays in place when the one below it leaves the column", async () => {
  const saves: (() => void)[] = [];
  const start = [...["X", "Y", "Z"].map((title) => ({ id: title, column: "b", title })), ...["One", "Two", "Three"].map((title) => ({ id: title, column: "a", title }))];
  function App() {
    const [cards, setCards] = useState<BoardCard[]>(start);
    return (
      <Board
        columns={COLUMNS}
        cards={cards}
        onMove={(id, to, before) => {
          setCards((all) => moveCard(all, id, to, before));
          return new Promise<void>((yes) => saves.push(yes));
        }}
      />
    );
  }
  render(<App />);
  const order = (name: string) => [...screen.getByRole("region", { name }).querySelectorAll("[data-open]")].map((card) => card.textContent);
  press("Three", "ArrowUp");
  await act(async () => {});
  expect(order("Now")).toEqual(["One", "Three", "Two"]);
  press("Two", "ArrowRight");
  expect(order("Now")).toEqual(["One", "Three"]);
  for (let n = 0; n < 2; n++) await act(async () => saves.forEach((save) => save()));
  expect(order("Now")).toEqual(["One", "Three"]);
  expect(order("Next")).toEqual(["X", "Y", "Two", "Z"]);
});

test("moveCard above a card in another column goes above the next one down, or to the end", () => {
  const cards = [["X", "b"], ["Two", "b"], ["One", "a"], ["Three", "a"], ["Four", "a"]].map(([id, column]) => ({ id, column }));
  const ids = (list: { id: string }[]) => list.map((card) => card.id);
  expect(ids(moveCard(cards, "Three", "a", "Two"))).toEqual(["X", "Two", "One", "Three", "Four"]);
  expect(ids(moveCard(cards, "X", "a", "Two"))).toEqual(["Two", "One", "Three", "Four", "X"]);
});

/** An app that keeps the cards itself and moves them inside onMove. Each save waits until you finish it. */
function OwnCards({ start, saves, moved = "at once" }: { start: BoardCard[]; saves: (() => void)[]; moved?: "at once" | "once saved" }) {
  const [cards, setCards] = useState(start);
  return (
    <Board
      columns={COLUMNS}
      cards={cards}
      onMove={async (id, to, before) => {
        const show = () => setCards((all) => moveCard(all, id, to, before));
        if (moved === "at once") show();
        await new Promise<void>((yes) => saves.push(yes));
        if (moved === "once saved") show();
      }}
    />
  );
}
const inNow = (titles: string[]) => titles.map((title) => ({ id: title, column: "a", title }));
const order = (name: string) => [...screen.getByRole("region", { name }).querySelectorAll("[data-open]")].map((card) => card.textContent);

const MOVED = ["at once", "once saved"] as const;

test.each(MOVED)("with your own cards moved %s, two quick moves in one column stay where you put them", async (moved) => {
  const saves: (() => void)[] = [];
  render(<OwnCards start={inNow(["One", "Two", "Three", "Four"])} saves={saves} moved={moved} />);
  press("Three", "ArrowUp");
  await act(async () => {});
  expect(order("Now")).toEqual(["One", "Three", "Two", "Four"]);
  /* The card that Three was put above goes to the end. */
  press("Two", "ArrowDown");
  await act(async () => {});
  expect(order("Now")).toEqual(["One", "Three", "Four", "Two"]);
  while (saves.length) {
    await act(async () => saves.shift()!());
    expect(order("Now")).toEqual(["One", "Three", "Four", "Two"]);
  }
});

test.each([0, 1])("a newer move that fails goes back to where the older one left the cards (save %i answers first)", async (first) => {
  const saves: { yes: () => void; no: (why: Error) => void }[] = [];
  render(<Board columns={COLUMNS} defaultCards={inNow(["One", "Two", "Three", "Four"])} onMove={() => new Promise<void>((yes, no) => saves.push({ yes, no }))} />);
  press("Three", "ArrowUp");
  press("Two", "ArrowDown");
  expect(order("Now")).toEqual(["One", "Three", "Four", "Two"]);
  const answers = [() => saves[0].yes(), () => saves[1].no(new Error("500"))];
  await act(async () => answers[first]());
  await act(async () => answers[1 - first]());
  expect(order("Now")).toEqual(["One", "Three", "Two", "Four"]);
});
