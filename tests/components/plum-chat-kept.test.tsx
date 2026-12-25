import { StrictMode } from "react";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";

import { PlumChatScreen, type PlumChatScreenProps } from "@/components/screens/plum-chat-screen";
import { Toaster } from "@/components/ui/toast";

/* jsdom has no editing commands, and can't make the address of a file. */
document.execCommand ??= () => false;
document.queryCommandState ??= () => false;
URL.createObjectURL = () => "blob:file";
URL.revokeObjectURL = () => {};

const CHAT: PlumChatScreenProps = {
  me: "jo",
  now: "2026-12-22T15:00:00Z",
  people: [{ id: "jo", name: "Jo Rivera" }, { id: "mara", name: "Mara Lind" }, { id: "tunde", name: "Tunde Bello" }],
  channels: [
    { id: "all", name: "all", kind: "channel", people: ["jo", "mara"] },
    { id: "rides", name: "rides", kind: "channel", people: ["jo", "mara"] },
    { id: "dm-mara", kind: "dm", people: ["mara"] },
  ],
};

const onSend = vi.fn();
const onDraft = vi.fn();
beforeEach(() => void vi.clearAllMocks());

const open = (props: Partial<PlumChatScreenProps> = {}) => render(<><PlumChatScreen {...CHAT} onSend={onSend} onDraft={onDraft} {...props} /><Toaster /></>);
const press = (el: Element) => act(async () => void fireEvent.click(el));
const file = (name: string) => new File(["x"], name);
const box = (name: RegExp | string = /^Message to/) => screen.getByRole("textbox", { name });
const type = (el: HTMLElement, text: string) =>
  act(async () => {
    el.textContent = text;
    fireEvent.input(el);
  });
const attach = (...files: File[]) => act(async () => void fireEvent.change(document.querySelector("input[type=file]")!, { target: { files } }));
const drop = async (...files: File[]) => {
  const dataTransfer = { types: ["Files"], files };
  const pane = screen.getByRole("region", { name: "all" });
  await act(async () => void fireEvent.dragOver(pane, { dataTransfer }));
  await act(async () => void fireEvent.drop(pane, { dataTransfer }));
};
const toSend = () => screen.queryAllByRole("button", { name: /^Remove .*\./ }).map((button) => button.getAttribute("aria-label")!.replace("Remove ", ""));
const go = (name: string) => press(within(screen.getByRole("navigation", { name: "Acme" })).getByRole("button", { name: new RegExp(`^${name}`) }));

/* --------------------------------------------------------------- Files */

test("a second drop keeps the file of the first one, and both are sent", async () => {
  open();
  await drop(file("a.png"));
  await drop(file("b.png"));
  expect(toSend()).toEqual(["a.png", "b.png"]);
  await press(screen.getByRole("button", { name: "Send" }));
  await waitFor(() => expect(onSend).toHaveBeenCalledTimes(1));
  expect(onSend.mock.calls[0][0].files.map((one: File) => one.name)).toEqual(["a.png", "b.png"]);
  expect(toSend()).toEqual([]);
});

test("a drop adds a file once in strict mode", async () => {
  render(<StrictMode><PlumChatScreen {...CHAT} onSend={onSend} onDraft={onDraft} /></StrictMode>);
  await drop(file("a.png"));
  await drop(file("b.png"));
  expect(toSend()).toEqual(["a.png", "b.png"]);
});

test("a drop keeps what was attached and typed a moment before", async () => {
  open();
  await attach(file("a.png"));
  await type(box(), "Two pictures");
  await drop(file("b.png"));
  expect(toSend()).toEqual(["a.png", "b.png"]);
  expect(box().textContent).toBe("Two pictures");
});

test("a file that was taken off does not come back with the next drop", async () => {
  open();
  await drop(file("a.png"));
  await type(box(), "Look");
  await press(screen.getByRole("button", { name: "Remove a.png" }));
  await drop(file("b.png"));
  expect(toSend()).toEqual(["b.png"]);
});

test("a file dropped on the Pins of a channel waits in its message", async () => {
  open();
  await attach(file("a.png"));
  const tab = (name: RegExp) => act(async () => void fireEvent.mouseDown(screen.getByRole("tab", { name })));
  await tab(/^Pins/);
  await drop(file("b.png"));
  await tab(/^Messages/);
  expect(toSend()).toEqual(["a.png", "b.png"]);
});

test("files over the limit are not left out without a word", async () => {
  open();
  await drop(...Array.from({ length: 9 }, (_, n) => file(`${n}.png`)));
  await drop(file("ten.png"), file("eleven.png"));
  expect(toSend()).toHaveLength(10);
  expect(toSend()).toContain("ten.png");
  await waitFor(() => expect(document.body.textContent).toContain("A message takes 10 files"));
});

/* --------------------------------------------------------- New message */

const pick = async (name: string) => {
  await act(async () => void fireEvent.change(screen.getByRole("combobox"), { target: { value: name } }));
  await press(screen.getAllByRole("option")[0]);
};

test("a new message brings its file and adds to the draft that was there", async () => {
  open({ defaultView: "new", drafts: { "dm-mara": "old unsent words" } });
  await attach(file("a.png"));
  await type(box("New message"), "Hello");
  await pick("Mara");
  expect([...box().children].map((line) => line.textContent)).toEqual(["old unsent words", "Hello"]);
  expect(toSend()).toEqual(["a.png"]);
  await waitFor(() => expect(onDraft).toHaveBeenLastCalledWith("dm-mara", "old unsent words\nHello"));
  expect(onDraft).not.toHaveBeenCalledWith("dm-mara", "Hello");
});

test("a new message with only a file brings it to a channel, beside the files that waited there", async () => {
  open();
  await attach(file("a.png"));
  await go("DMs");
  await press(screen.getByRole("button", { name: "New message" }));
  await attach(file("b.png"));
  await pick("all");
  expect(toSend()).toEqual(["a.png", "b.png"]);
});

test("a new message with nothing in it leaves the draft alone", async () => {
  open({ defaultView: "new", drafts: { "dm-mara": "old unsent words" } });
  await pick("Mara");
  expect(box().textContent).toBe("old unsent words");
  expect(onDraft).not.toHaveBeenCalled();
});

test("a new message to someone new keeps its file when the server gives the conversation another id", async () => {
  let made: (room: { id: string }) => void = () => {};
  open({ defaultView: "new", onCreateChannel: () => new Promise((yes) => void (made = yes)) });
  await attach(file("a.png"));
  await type(box("New message"), "Hello");
  await pick("Tunde");
  expect(toSend()).toEqual(["a.png"]);
  await act(async () => made({ id: "server-id" }));
  expect(box().textContent).toBe("Hello");
  expect(screen.getByRole("button", { name: /^Outgoing/ }).textContent).toBe("Outgoing1");
  await press(screen.getByRole("button", { name: "Send" }));
  await waitFor(() => expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ channel: "server-id", text: "Hello", files: [expect.objectContaining({ name: "a.png" })] })));
});

/* ---------------------------------------------------------------- Call */

const call = () => within(screen.getByRole("region", { name: "Your call" }));
const isOn = (name: string) => call().getByRole("button", { name }).getAttribute("aria-pressed");

test.each(["DMs", "Activity", "Later", "Files"])("the call keeps its microphone and camera on %s", async (place) => {
  const onCallDevice = vi.fn();
  open({ onJoinCall: vi.fn(), onLeaveCall: vi.fn(), onSave: vi.fn(), onCallDevice });
  await press(screen.getByRole("button", { name: /^(Call|Start a call)/ }));
  await press(call().getByRole("button", { name: "Microphone" }));
  await press(call().getByRole("button", { name: "Camera" }));
  await go(place);
  expect([isOn("Microphone"), isOn("Camera")]).toEqual(["false", "true"]);
  await press(call().getByRole("button", { name: "Microphone" }));
  expect(onCallDevice.mock.calls).toEqual([["microphone", false], ["camera", true], ["microphone", true]]);
});

test("a call can be muted and left from the search, and the focus stays on the page", async () => {
  const onLeaveCall = vi.fn();
  open({ defaultView: "search", defaultQuery: "bike", calls: [{ channel: "all", people: ["jo"], startedAt: "2026-12-22T14:00:00Z" }], onJoinCall: vi.fn(), onLeaveCall, onCallDevice: vi.fn() });
  await press(call().getByRole("button", { name: "Microphone" }));
  expect(isOn("Microphone")).toBe("false");
  const leave = call().getByRole("button", { name: "Leave" });
  leave.focus();
  await press(leave);
  expect(onLeaveCall).toHaveBeenCalledWith("all");
  expect(screen.queryByRole("region", { name: "Your call" })).toBeNull();
  expect(document.activeElement).not.toBe(document.body);
});

const mutedCall = async (props: Partial<PlumChatScreenProps>) => {
  open({ onJoinCall: vi.fn(), onLeaveCall: vi.fn(), onCallDevice: vi.fn(), calls: [{ channel: "all", people: ["jo"], startedAt: "2026-12-22T14:00:00Z" }], ...props });
  await press(call().getByRole("button", { name: "Microphone" }));
};
const sideRow = (name: RegExp) => within(screen.getByRole("region", { name: "Channels" })).getByRole("button", { name });

test("a new call starts over", async () => {
  await mutedCall({});
  await press(sideRow(/^rides/));
  await press(screen.getByRole("button", { name: /^(Call|Start a call)/ }));
  expect(call().getByRole("button", { name: "#rides" })).toBeTruthy();
  expect(isOn("Microphone")).toBe("true");
});

test("a call that did not start, or could not be left, leaves the microphone off", async () => {
  await mutedCall({ onJoinCall: async () => ({ error: "No" }), onLeaveCall: async () => ({ error: "No" }) });
  await press(call().getByRole("button", { name: "Leave" }));
  await waitFor(() => expect(isOn("Microphone")).toBe("false"));
  await press(sideRow(/^rides/));
  await press(screen.getByRole("button", { name: /^(Call|Start a call)/ }));
  await waitFor(() => expect(call().getByRole("button", { name: "#all" })).toBeTruthy());
  expect(isOn("Microphone")).toBe("false");
});
