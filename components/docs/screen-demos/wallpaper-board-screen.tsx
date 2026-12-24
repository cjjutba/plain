"use client";

import { useState } from "react";

import { board, boards, cards, covers, events, labels, lists, me, now, people, planned } from "@/components/docs/samples/wallpaper-board-screen";
import { WallpaperBoardScreen, type WallpaperBoardScreenProps } from "@/components/screens/wallpaper-board-screen";
import { toast } from "@/components/ui/toast";

import { Asked, later, useViews, useWide } from "./shared";

const VIEWS = [
  { value: "main", label: "Board" },
  { value: "card", label: "Card window" },
  { value: "quick", label: "Quick edit" },
  { value: "add", label: "Add a card" },
  { value: "filter", label: "Filter" },
  { value: "list", label: "List menu" },
  { value: "wallpapers", label: "Wallpapers" },
  { value: "inbox", label: "Inbox" },
  { value: "planner", label: "Planner" },
  { value: "table", label: "Table" },
  { value: "boards", label: "Switch boards" },
  { value: "empty", label: "Empty board" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Error" },
];

/* What each view starts with. */
const START: Record<string, Partial<WallpaperBoardScreenProps>> = {
  card: { defaultOpenId: "c6" },
  quick: { defaultShow: "quick" },
  add: { defaultShow: "compose" },
  filter: { defaultShow: "filter", defaultNames: true, defaultFilter: { labels: ["table", "trade"] } },
  list: { defaultShow: "list" },
  wallpapers: { defaultShow: "wallpapers" },
  inbox: { defaultPanes: ["inbox", "board"], board: { ...board, wallpaper: "aurora" } },
  planner: { defaultPanes: ["planner", "board"], defaultCards: planned, board: { ...board, wallpaper: "tide" } },
  table: { defaultView: "table", board: { ...board, wallpaper: "dunes" } },
  boards: { defaultShow: "boards" },
  empty: { defaultLists: [], defaultCards: [], board: { ...board, id: "new", title: "Autumn market", starred: false, wallpaper: "frost" } },
  loading: { loading: true },
};

/* A plain shape for a mark. */
const mark = (
  <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
    <circle cx="12" cy="12" r="11" className="fill-brand" />
    <path d="M6.5 14.5a5.5 5.5 0 0 0 11 0z" className="fill-brand-ink" />
  </svg>
);

function WallpaperBoardScreenDemo() {
  /* On a phone the bar at the bottom is full. */
  const wide = useWide();
  const { view, picked, picker } = useViews(VIEWS, wide === false ? "above-bar" : "bottom-right");
  const [fixed, setFixed] = useState<number | null>(null);
  const [opened, setOpened] = useState<{ picked: number; id: string } | null>(null);
  const start = START[view] ?? {};
  /* Every other board is empty here. */
  const other = opened?.picked === picked && opened.id !== board.id ? boards.find((b) => b.id === opened.id) : undefined;
  return (
    <>
      <WallpaperBoardScreen
        key={picked}
        board={other ?? board}
        defaultLists={other ? [] : lists}
        defaultCards={other ? [] : cards}
        defaultLabels={labels}
        boards={boards}
        people={people}
        me={me}
        events={events}
        covers={covers}
        now={now}
        logo={mark}
        homeHref="/boards"
        helpHref="/help"
        accountHref="/account"
        unread
        error={view === "error" && fixed !== picked ? "The studio's connection dropped. Your cards are safe." : undefined}
        onRetry={() => setFixed(picked)}
        onCardCreate={async (card) => {
          await later();
          return { id: card.id.replace("card", "saved") };
        }}
        onCardUpdate={() => later()}
        onCardMove={async (id) => {
          await later();
          /* This one fails on purpose: the thermocouple card always goes back. */
          if (id === "c24") return { error: "Kiln 2 is closed for the year, so this card stays in Done." };
        }}
        onCardDelete={() => later()}
        onListCreate={async (list) => {
          await later();
          return { id: list.id.replace("list", "saved-list") };
        }}
        onListUpdate={() => later()}
        onListMove={() => later()}
        onLabelCreate={() => later()}
        onLabelUpdate={() => later()}
        onLabelDelete={() => later()}
        onBoardUpdate={() => later()}
        onBoardOpen={(id) => setOpened({ picked, id })}
        onBoardCreate={async ({ title }) => {
          await later();
          toast(`${title} is ready`, { description: "Your app opens it now." });
        }}
        onInvite={() => later()}
        onNotifications={() => toast("Open your notifications here")}
        onNavigate={(href) => toast(`This goes to ${href}`)}
        {...(other ? {} : start)}
      />
      {picker}
    </>
  );
}

export default function WallpaperBoardScreenPreview() {
  return (
    <Asked>
      <WallpaperBoardScreenDemo />
    </Asked>
  );
}
