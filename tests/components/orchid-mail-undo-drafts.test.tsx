import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { OrchidMailScreen, type MailDraft, type MailThread, type OrchidMailScreenProps } from "@/components/screens/orchid-mail-screen";

const settle = () => act(async () => void (await vi.advanceTimersByTimeAsync(20)));
const pass = (ms: number) => act(async () => void (await vi.advanceTimersByTimeAsync(ms)));
const press = async (name: string | RegExp) => {
  const button = screen.getAllByRole("button", { name })[0];
  await act(async () => {
    button.focus();
    fireEvent.click(button);
  });
  await settle();
};
const key = async (name: string, at: Element = document.body, more = {}) => {
  await act(async () => void fireEvent.keyDown(at, { key: name, ...more }));
  await settle();
};
const words = () => screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Message" });
const type = async (text: string) => {
  await act(async () => void fireEvent.change(words(), { target: { value: text } }));
};
const addTo = async (email: string) => {
  const field = screen.getByRole("combobox", { name: "To" });
  await act(async () => void fireEvent.change(field, { target: { value: email } }));
  await key("Enter", field);
};

const thread = (more: Partial<MailThread> = {}): MailThread => ({
  id: "roof",
  subject: "The roof",
  messages: [{ id: "m1", from: "ada@site.example", to: ["me@acme.example"], date: "2026-12-24T09:00:00Z", body: "When can you start?" }],
  ...more,
});

function open({ draft, ...more }: Partial<OrchidMailScreenProps> & { draft?: MailDraft } = {}) {
  const onSend = vi.fn<NonNullable<OrchidMailScreenProps["onSend"]>>();
  const onUpdate = vi.fn<NonNullable<OrchidMailScreenProps["onUpdate"]>>();
  render(
    <OrchidMailScreen
      me={{ name: "Me", email: "me@acme.example" }}
      people={[{ name: "Ada", email: "ada@site.example" }]}
      defaultThreads={[thread({ draft }), thread({ id: "yard", subject: "The yard" })]}
      now="2026-12-24T10:00:00Z"
      timeZone="UTC"
      onSend={onSend}
      onUpdate={onUpdate}
      {...more}
    />
  );
  const drafts = () => onUpdate.mock.calls.flatMap(([, values]) => ("draft" in values ? [values.draft] : []));
  return { onSend: (more.onSend as typeof onSend) ?? onSend, onUpdate, drafts };
}

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

/* ---------------------------------------------------------------- Undo */

test("a message that has gone out can't be taken back, not on the notice and not with z", async () => {
  const { onSend } = open({ defaultOpenId: "roof" });
  await key("r");
  await type("On Monday");
  await press("Send");
  const notice = screen.getByRole("button", { name: "Undo" });
  await act(async () => notice.focus());
  await pass(5000);
  expect(onSend).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("button", { name: "Undo" })).toBeNull();
  expect(document.activeElement).not.toBe(document.body);

  await key("z");
  expect(screen.getAllByText("There is nothing to undo").length).toBeGreaterThan(0);
  expect(screen.queryByRole("textbox", { name: "Message" })).toBeNull();
  await pass(10_000);
  expect(onSend).toHaveBeenCalledTimes(1);
});

test("the notice closes after the wait, also when its Undo had the focus", async () => {
  open({ defaultOpenId: "roof" });
  await key("r");
  await type("On Monday");
  await press("Send");
  await act(async () => screen.getByRole("button", { name: "Undo" }).focus());
  await pass(5000);
  await pass(7000);
  expect(screen.queryAllByText("Message sent")).toEqual([]);
});

test("z after a message has gone out takes back the change before it", async () => {
  const { onUpdate } = open({ defaultOpenId: "roof" });
  await key("s");
  await key("r");
  await type("On Monday");
  await press("Send");
  await pass(5000);
  await key("z");
  expect(onUpdate).toHaveBeenLastCalledWith(["roof"], { starred: false });
});

test("a send that fails says so, and the words can be opened again", async () => {
  const onSend = vi.fn(async () => ({ error: "The server is down." }));
  open({ defaultOpenId: "roof", onSend });
  await key("r");
  await type("On Monday");
  await press("Send");
  await pass(5000);
  expect(screen.getByRole("alert").textContent).toBe("Not sent to Ada. The server is down.");
  await key("Escape");
  await press("Open");
  expect(words().value).toBe("On Monday");
});

test("a message taken back in time is not sent, and is kept when you walk away from it", async () => {
  const { onSend, drafts } = open({ defaultOpenId: "roof" });
  await key("r");
  await type("On Monday");
  await press("Send");
  await pass(1000);
  await press("Undo");
  expect(words().value).toBe("On Monday");
  await key("Escape", words());
  await pass(10_000);
  expect(onSend).not.toHaveBeenCalled();
  expect(drafts().at(-1)).toMatchObject({ body: "On Monday" });
});

test("what is being written stays when an older message is taken back", async () => {
  const { onUpdate } = open({ defaultOpenId: "roof" });
  await key("r");
  await type("On Monday");
  await press("Send");
  await press("Next conversation");
  await key("r");
  await type("About the yard");
  await press("Undo");
  await type("On Tuesday");
  await pass(2000);
  expect(onUpdate).toHaveBeenCalledWith(["yard"], { draft: expect.objectContaining({ body: "About the yard" }) });
});

/* -------------------------------------------------------------- Drafts */

test.each([["r"], ["a"], ["Enter"]])("a reply with %s goes on with the draft that was kept", async (name) => {
  const { drafts } = open({ defaultOpenId: "roof" });
  await key("r");
  await type("First words");
  await key("Escape", words());
  await key(name);
  expect(words().value).toBe("First words");
  await type("First words, and more");
  await pass(2000);
  expect(drafts().map((draft) => draft?.body)).toEqual(["First words", "First words, and more"]);
});

test("a ready answer goes under the words that were kept", async () => {
  open({ defaultThreads: [thread({ replies: [{ label: "Yes", body: "Yes, gladly." }] })], defaultOpenId: "roof" });
  await key("r");
  await type("First words");
  await key("Escape", words());
  await key("1");
  expect(words().value).toBe("First words\n\nYes, gladly.");
  await type("First words\n\nYes, gladly. Bye");
  await key("Escape", words());
  await key("1");
  expect(words().value).toBe("First words\n\nYes, gladly. Bye");
});

test("a forward takes the kept words along, and not who the answer went to", async () => {
  const { onSend } = open({ defaultOpenId: "roof" });
  await key("r");
  await type("First words");
  await key("Escape", words());
  await key("f");
  expect(words().value).toBe("First words");
  await addTo("bo@site.example");
  await press("Send");
  await pass(5000);
  expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ to: ["bo@site.example"], body: "First words", forward: true }));
});

test("words written while a message waits stay when it is taken back", async () => {
  const { drafts } = open({ defaultOpenId: "roof" });
  await key("r");
  await type("On Monday");
  await press("Send");
  await key("r");
  await type("And bring tea");
  await press("Undo");
  expect(words().value).toBe("On Monday\n\nAnd bring tea");
  await pass(2000);
  expect(drafts().at(-1)?.body).toBe("On Monday\n\nAnd bring tea");
});

test("words written while a message waits stay when it fails", async () => {
  const { drafts } = open({ defaultOpenId: "roof", onSend: vi.fn(async () => ({ error: "The server is down." })) });
  await key("r");
  await type("On Monday");
  await pass(2000);
  await press("Send");
  await key("r");
  await type("And bring tea");
  await pass(5000);
  expect(words().value).toBe("On Monday\n\nAnd bring tea");
  expect(drafts().at(-1)?.body).toBe("On Monday\n\nAnd bring tea");
});

test("words written after a draft was thrown away stay when it comes back", async () => {
  open({ defaultOpenId: "roof" });
  await key("r");
  await type("First words");
  await press("Throw the draft away");
  await key("r");
  await type("Second words");
  await press("Undo");
  expect(words().value).toBe("First words\n\nSecond words");
});

test("a reply after a message that went out starts empty", async () => {
  open({ defaultOpenId: "roof" });
  await key("r");
  await type("On Monday");
  await press("Send");
  await key("r");
  expect(words().value).toBe("");
});

test("a new message still goes out when its draft could not be saved", async () => {
  const onCreate = vi.fn(async () => ({ error: "The server is down." }));
  const { onSend } = open({ defaultOpen: "compose", onCreate });
  await addTo("bo@site.example");
  await type("Hello Bo");
  await pass(2000);
  expect(screen.getByRole("alert").textContent).toBe("The draft was not saved. The server is down.");
  await press("Send");
  await pass(5000);
  expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ to: ["bo@site.example"], body: "Hello Bo" }));
});

/* ------------------------------------------------------------- Forward */

test("a forward that was kept comes back as a forward, with who it goes to", async () => {
  const { onSend, drafts } = open({ defaultOpenId: "roof" });
  await key("f");
  await addTo("bo@site.example");
  await key("Escape", words());
  expect(drafts().at(-1)).toMatchObject({ to: ["bo@site.example"], forward: true });
  await key("Escape");
  await key("Enter");
  await type("Have a look");
  await press("Send");
  await pass(5000);
  expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ threadId: "roof", to: ["bo@site.example"], body: "Have a look", forward: true }));
  const sent = screen.getByText("Have a look").closest("section")!;
  fireEvent.click(within(sent).getByRole("button", { name: "Older words" }));
  expect(within(sent).getByText(/From Ada\s+When can you start\?/)).toBeTruthy();
});

test("a forward that waits for its time is still one after Cancel and edit", async () => {
  const { onSend } = open({ defaultOpenId: "roof", draft: { to: ["bo@site.example"], subject: "Fwd: The roof", body: "Have a look", sendAt: "2026-12-25T09:00:00Z", forward: true } });
  await press(/Cancel and edit/);
  await press("Send");
  await pass(5000);
  expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ to: ["bo@site.example"], forward: true, sendAt: undefined }));
});

test("a screen that starts with a kept forward opens it as one", async () => {
  const { onSend } = open({ defaultOpenId: "roof", defaultOpen: "reply", draft: { to: ["bo@site.example"], subject: "Fwd: The roof", body: "Have a look", forward: true } });
  await press("Send");
  await pass(5000);
  expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ forward: true }));
});

test("a kept answer is sent as an answer", async () => {
  const { onSend } = open({ draft: { to: ["ada@site.example"], subject: "Re: The roof", body: "On Monday" } });
  await key("Enter");
  await press("Send");
  await pass(5000);
  expect(onSend.mock.calls[0][0].forward).toBeUndefined();
});
