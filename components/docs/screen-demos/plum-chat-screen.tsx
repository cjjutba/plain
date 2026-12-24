"use client";

import { useEffect, useRef, useState } from "react";

import { PlumChatScreen, type ChatCall, type ChatMessage, type PlumChatScreenProps } from "@/components/screens/plum-chat-screen";
import { toast } from "@/components/ui/toast";
import { CHANNELS, DRAFTS, ME, MESSAGES, NOW, PEOPLE, READ, SAVED, SCHEDULED } from "@/components/docs/samples/plum-chat-screen";

import { Asked, later, useViews } from "./shared";

const VIEWS = [
  { value: "main", label: "Channel" },
  { value: "thread", label: "Thread" },
  { value: "dm", label: "Direct message" },
  { value: "dms", label: "All direct messages" },
  { value: "activity", label: "Activity" },
  { value: "threads", label: "All threads" },
  { value: "later", label: "Saved for later" },
  { value: "search", label: "Search" },
  { value: "details", label: "Channel details" },
  { value: "call", label: "Call" },
  { value: "theme", label: "Another theme" },
  { value: "empty", label: "Nothing yet" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Could not load" },
];

const STARTS: Record<string, Partial<PlumChatScreenProps>> = {
  thread: { defaultThread: "design-plan" },
  dm: { defaultChannel: "dm-tunde" },
  dms: { defaultView: "dms", defaultChannel: "dm-mara" },
  activity: { defaultView: "activity", defaultChannel: "riders" },
  threads: { defaultView: "threads" },
  later: { defaultView: "later", defaultChannel: "riders" },
  search: { defaultView: "search", defaultQuery: "bike" },
  details: { defaultOpen: "details" },
  call: { read: { ...READ, design: "call-now" } },
  theme: { defaultSettings: { theme: "cloud" }, defaultOpen: "settings" },
  empty: { channels: [], messages: [], people: PEOPLE.slice(0, 1), read: {}, saved: [], drafts: {}, scheduled: [], defaultChannel: undefined },
  loading: { loading: true },
  error: { error: "Check your connection, then try again." },
};

const BACK = ["Good point, let me look at that after this.", "Ha, fair enough 😄", "Yes. I will put it in the plan.", "Can we talk about it tomorrow? I want to see it on the real bike first."];

/** The clock and the messages stand in for a server. */
function Chat({ view }: { view: string }) {
  const [now, setNow] = useState(NOW);
  const [messages, setMessages] = useState(() => (view === "call" ? [...MESSAGES, { id: "call-now", channel: "design", from: "mara", at: "2026-12-22T14:51:00", kind: "call" as const, text: "Mara Lindqvist started it." }] : MESSAGES));
  const [typing, setTyping] = useState<Record<string, string[]>>({ design: ["mara"] });
  const [calls, setCalls] = useState<ChatCall[]>(view === "call" ? [{ channel: "design", people: ["mara", "tunde", ME], startedAt: NOW }] : []);
  const sent = useRef(0);
  const clock = useRef(NOW);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const all = timers.current;
    const start = Date.now();
    const tick = setInterval(() => {
      const at = new Date(Date.parse(NOW) + Date.now() - start);
      clock.current = new Date(at.getTime() - at.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
      setNow(clock.current);
    }, 20000);
    return () => {
      clearInterval(tick);
      all.forEach(clearTimeout);
    };
  }, []);

  const add = (message: ChatMessage) => setMessages((all) => (all.some((item) => item.id === message.id) ? all : [...all, message]));
  const change = (id: string, values: (message: ChatMessage) => Partial<ChatMessage>) => setMessages((all) => all.map((item) => (item.id === id ? { ...item, ...values(item) } : item)));

  /** Someone who is in the conversation types for a moment and writes back. */
  function answer(channel: string, replyTo?: string) {
    const from = channel.startsWith("dm-") ? channel.slice(3).split("-")[0] : "mara";
    if (from === ME || !PEOPLE.some((person) => person.id === from)) return;
    const place = replyTo ?? channel;
    timers.current.push(
      setTimeout(() => setTyping((all) => ({ ...all, [place]: [from] })), 1200),
      setTimeout(() => {
        setTyping((all) => ({ ...all, [place]: [] }));
        add({ id: `answer-${sent.current}`, channel, from, at: clock.current, text: BACK[sent.current % BACK.length], ...(replyTo && { replyTo }) });
      }, 3800)
    );
  }

  const start = STARTS[view] ?? {};
  return (
    <PlumChatScreen
      me={ME}
      people={PEOPLE}
      channels={CHANNELS}
      messages={messages}
      read={READ}
      saved={SAVED}
      drafts={DRAFTS}
      scheduled={SCHEDULED}
      typing={view === "main" || view === "thread" ? typing : { ...typing, design: [] }}
      calls={calls}
      now={now}
      defaultChannel="design"
      messageHref={(message) => `/view/plum-chat-screen?message=${message.id}`}
      onSend={async ({ id, files, ...message }) => {
        await later(700);
        sent.current += 1;
        /* This one fails on purpose, once: write "fail" anywhere in a message. A change to a message with that word fails too. */
        if (/\bfail\b/i.test(message.text) && !failed.has(id)) {
          failed.add(id);
          return { error: "Check your connection." };
        }
        const saved = { id: `sent-${id}`, at: clock.current, sentAs: id };
        /* With files, the screen keeps its own copy of them. */
        if (!files.length) add({ ...message, ...saved, from: ME });
        answer(message.channel, message.replyTo);
        return saved;
      }}
      onEdit={async (id, text) => {
        await later(500);
        if (/\bfail\b/i.test(text)) return { error: "Check your connection." };
        change(id, () => ({ text, edited: true }));
      }}
      onDelete={async (id) => {
        await later(500);
        setMessages((all) => all.filter((item) => item.id !== id));
      }}
      onReact={async (id, emoji, on) => {
        await later(300);
        change(id, ({ reactions = [] }) => {
          const others = reactions.map((item) => (item.emoji === emoji ? { emoji, by: item.by.filter((who) => who !== ME) } : item));
          const next = !on ? others : others.some((item) => item.emoji === emoji) ? others.map((item) => (item.emoji === emoji ? { emoji, by: [...item.by, ME] } : item)) : [...others, { emoji, by: [ME] }];
          return { reactions: next.filter((item) => item.by.length) };
        });
      }}
      onPin={async (id, on) => {
        await later(300);
        change(id, () => ({ pinnedBy: on ? ME : undefined }));
      }}
      onSave={() => later(300)}
      onDraft={() => later(300)}
      onSchedule={() => later(500)}
      onUnschedule={() => later(300)}
      onCreateChannel={() => later(700)}
      onUpdateChannel={() => later(500)}
      onLeaveChannel={() => later(500)}
      onStatus={() => later(400)}
      onPresence={() => later(300)}
      onPause={() => later(300)}
      onJoinCall={async (channel) => {
        await later(400);
        if (calls.some((call) => call.channel === channel)) return;
        setCalls([...calls, { channel, people: [ME], startedAt: clock.current }]);
        add({ id: `call-${sent.current}-${channel}`, channel, from: ME, at: clock.current, kind: "call", text: "Jo Rivera started it." });
      }}
      onLeaveCall={async (channel) => {
        await later(300);
        setCalls((all) => all.filter((call) => call.channel !== channel || call.people.some((who) => who !== ME)));
      }}
      onCallDevice={() => {}}
      onSettings={() => later(300)}
      onSignOut={() => toast("This signs them out in your app")}
      onNavigate={(href) => toast(`This opens ${href}`)}
      onRetry={() => toast("This loads the messages again")}
      {...start}
    />
  );
}

const failed = new Set<string>();

function PlumChatScreenDemo() {
  const { view, picked, picker } = useViews(VIEWS, "top");
  return (
    <>
      <Chat key={picked} view={view} />
      {picker}
    </>
  );
}

export default function PlumChatScreenPreview() {
  return (
    <Asked>
      <PlumChatScreenDemo />
    </Asked>
  );
}
