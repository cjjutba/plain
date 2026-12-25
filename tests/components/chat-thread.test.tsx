import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { AgentSteps } from "@/components/blocks/agent-steps";
import { type ChatMessage, ChatThread } from "@/components/blocks/chat-thread";

test("with no messages it only says how to start", () => {
  render(<ChatThread />);
  expect(screen.getByRole("log").textContent).toBe("Ask something to start.");
});

test("agent steps with no steps draw nothing", () => {
  expect(render(<AgentSteps />).container.innerHTML).toBe("");
});

test("a reply that never came can be asked for again", async () => {
  const user = userEvent.setup();
  const onRetry = vi.fn();
  const messages = [{ id: "1", role: "user" as const, text: "Hello" }];
  const { rerender } = render(<ChatThread messages={messages} error="The model is busy." onRetry={onRetry} />);
  expect(screen.getByRole("alert").textContent).toBe("The model is busy.");
  await user.click(screen.getByRole("button", { name: "Try again" }));
  expect(onRetry).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(screen.getByRole("region", { name: "Conversation" }));
  /* While the next one is on its way there is nothing to retry. */
  rerender(<ChatThread messages={messages} busy error="The model is busy." onRetry={onRetry} />);
  expect(screen.queryByRole("button", { name: "Try again" })).toBeNull();
  expect(screen.queryByText("The model is busy.")).toBeNull();
  /* Stopped before a word came. */
  rerender(<ChatThread messages={messages} onRetry={onRetry} />);
  expect(screen.getAllByRole("button", { name: "Try again" })).toHaveLength(1);
});

test("a message with only a file has no empty bubble", () => {
  const { container } = render(<ChatThread messages={[{ id: "1", role: "user", text: "", files: [new File(["a"], "log.txt")] }]} />);
  expect(screen.getByRole("list", { name: "Attached files" }).textContent).toBe("log.txt");
  expect(container.querySelector("p")).toBeNull();
});

test("the hidden text of a message stays inside the part that scrolls", () => {
  render(<ChatThread messages={[{ id: "1", role: "user", text: "Hello" }]} />);
  expect(screen.getByText("You said").closest(".relative")).toBe(screen.getByRole("region", { name: "Conversation" }));
});

/* Counts what a markdown renderer would do: once for each time it draws. */
function counted() {
  const drawn: string[] = [];
  function Markdown({ children, tone = "plain" }: { children: string; tone?: string }) {
    drawn.push(children);
    return <p data-tone={tone}>{children}</p>;
  }
  return { drawn, Markdown };
}

const TALK: ChatMessage[] = [
  { id: "1", role: "user", text: "One?" },
  { id: "2", role: "assistant", text: "One." },
  { id: "3", role: "user", text: "Two?" },
];

test("a word that streams in draws only the reply it belongs to", () => {
  const { drawn, Markdown } = counted();
  const stable = (text: string) => <Markdown>{text}</Markdown>;
  const thread = (text: string, renderText: (text: string) => React.ReactNode) => (
    <ChatThread busy messages={[...TALK, { id: "4", role: "assistant", text }]} onRetry={() => {}} renderText={renderText} />
  );
  const { rerender } = render(thread("T", stable));
  drawn.length = 0;
  rerender(thread("Tw", stable));
  rerender(thread("Two", stable));
  expect(drawn).toEqual(["Tw", "Two"]);

  /* The same for one written inline, with a wrapper, a style and options that are new each time. */
  const inline = () =>
    function draw(text: string) {
      return (
        <div className="prose" style={{ margin: 0 }}>
          {[<Markdown key="a">{text}</Markdown>]}
        </div>
      );
    };
  rerender(thread("Two", inline()));
  drawn.length = 0;
  rerender(thread("Two.", inline()));
  expect(drawn).toEqual(["Two."]);
});

test("a renderText that draws something new is never left behind", () => {
  const { Markdown } = counted();
  const tones = () => [...document.querySelectorAll("[data-tone]")].map((el) => el.getAttribute("data-tone"));
  const messages: ChatMessage[] = [...TALK, { id: "4", role: "assistant", text: "Two." }];
  const { rerender } = render(<ChatThread messages={messages} renderText={(text) => <Markdown tone="warm">{text}</Markdown>} />);
  expect(tones()).toEqual(["warm", "warm"]);
  rerender(<ChatThread messages={messages} renderText={(text) => <Markdown tone="cold">{text}</Markdown>} />);
  expect(tones()).toEqual(["cold", "cold"]);

  /* Functions, objects, lists and plain text. */
  const log = screen.getByRole("log");
  const answers: ((text: string, n: number) => React.ReactNode)[] = [
    (text, n) => <Call draw={() => `${text}${n}`} />,
    (text, n) => <p dangerouslySetInnerHTML={{ __html: `${text}${n}` }} />,
    (text, n) => [text, <b key={n}>{n}</b>],
    (text, n) => `${text}${n}`,
  ];
  for (const answer of answers) {
    for (const n of [1, 2]) {
      rerender(<ChatThread messages={messages} renderText={(text) => answer(text, n)} />);
      expect(log.textContent).toContain(`One.${n}`);
      expect(log.textContent).toContain(`Two.${n}`);
    }
  }
  rerender(<ChatThread messages={messages} />);
  expect(log.textContent).not.toContain("One.2");
});

function Call({ draw }: { draw: () => string }) {
  return <p>{draw()}</p>;
}

test("a reply that changes is drawn again, also when the app changes the message itself", () => {
  const messages: ChatMessage[] = [...TALK, { id: "4", role: "assistant", text: "Two.", files: [] }];
  const { rerender } = render(<ChatThread messages={messages} />);
  /* The same object with other words in it. */
  messages[1].text = "Edited.";
  messages[2].text = "Edited too?";
  messages[1].files = [{ name: "log.txt" }];
  messages[1].before = "Read a file";
  rerender(<ChatThread messages={[...messages]} />);
  expect(screen.queryByText("One.")).toBeNull();
  for (const text of ["Edited.", "Edited too?", "log.txt", "Read a file"]) expect(screen.getByText(text)).toBeTruthy();
  /* A new object with the same id. */
  rerender(<ChatThread messages={messages.map((m) => ({ ...m, text: m.text.toUpperCase() }))} />);
  expect(screen.getByText("EDITED.")).toBeTruthy();
});

test("copy and try again use what is there now", async () => {
  const user = userEvent.setup();
  const first = vi.fn();
  const second = vi.fn();
  const messages: ChatMessage[] = [...TALK, { id: "4", role: "assistant", text: "Two." }];
  const { rerender } = render(<ChatThread messages={messages} onRetry={first} />);
  rerender(<ChatThread messages={[{ ...messages[0] }, { ...messages[1], text: "Edited." }, ...messages.slice(2)]} onRetry={second} />);
  await user.click(screen.getByRole("button", { name: "Try again" }));
  expect(first).not.toHaveBeenCalled();
  expect(second).toHaveBeenCalledOnce();
  await user.click(screen.getAllByRole("button", { name: "Copy the reply" })[0]);
  expect(await navigator.clipboard.readText()).toBe("Edited.");
});

test("a reply that stops halfway keeps its words and can be asked for again", async () => {
  const user = userEvent.setup();
  const onRetry = vi.fn();
  const half: ChatMessage[] = [...TALK, { id: "4", role: "assistant", text: "Two is" }];
  const { rerender } = render(<ChatThread busy messages={half} onRetry={onRetry} />);
  expect(screen.queryByRole("button", { name: "Try again" })).toBeNull();
  expect(screen.getAllByRole("button", { name: "Copy the reply" })).toHaveLength(1);
  rerender(<ChatThread messages={half} error="The connection dropped." onRetry={onRetry} />);
  expect(screen.getByText("Two is")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Try again" }));
  expect(onRetry).toHaveBeenCalledOnce();
  rerender(<ChatThread busy messages={TALK} onRetry={onRetry} />);
  expect(screen.queryByText("Two is")).toBeNull();
  rerender(<ChatThread messages={[...TALK, { id: "5", role: "assistant", text: "Two is enough." }]} onRetry={onRetry} />);
  expect(screen.getByText("Two is enough.")).toBeTruthy();
  expect(screen.getAllByRole("button", { name: "Copy the reply" })).toHaveLength(2);
  expect(screen.getAllByRole("button", { name: "Try again" })).toHaveLength(1);
});
