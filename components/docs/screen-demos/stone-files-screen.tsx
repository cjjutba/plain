"use client";

import { StoneFilesScreen, type StoneFilesScreenProps } from "@/components/screens/stone-files-screen";
import { BriefcaseIcon } from "@/components/icons/briefcase";
import { BuildingIcon } from "@/components/icons/building";
import { FileUpIcon } from "@/components/icons/file-up";
import { PencilIcon } from "@/components/icons/pencil";
import { SendIcon } from "@/components/icons/send";
import { toast } from "@/components/ui/toast";
import { ACTIVITY, ARRIVED, COMMENTS, drawing, ITEMS, ME, NOW, PEOPLE, SECTIONS, SUGGESTED, UPLOADS } from "@/components/docs/samples/stone-files-screen";

import { Asked, Fresh, later, useViews, useWide } from "./shared";

const VIEWS = [
  { value: "main", label: "All files" },
  { value: "folder", label: "Folder" },
  { value: "list", label: "List" },
  { value: "selected", label: "Picked files" },
  { value: "menu", label: "File menu" },
  { value: "uploads", label: "Uploads" },
  { value: "share", label: "Share" },
  { value: "move", label: "Move" },
  { value: "video", label: "Video and comments" },
  { value: "document", label: "Document" },
  { value: "deleted", label: "Deleted files" },
  { value: "empty", label: "Empty folder" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Could not load" },
];

const STARTS: Record<string, Partial<StoneFilesScreenProps>> = {
  folder: { defaultFolder: "stalls" },
  list: { defaultFolder: "photos", defaultLayout: "list" },
  selected: { defaultFolder: "stalls", defaultSelected: ["shelf", "garden", "harbour"], defaultOpen: "info" },
  menu: { defaultFolder: "stalls", defaultSelected: ["harbour"], defaultOpen: "menu" },
  uploads: { defaultFolder: "stalls", defaultUploads: UPLOADS },
  share: { defaultFolder: "photos", defaultOpen: "share" },
  move: { defaultFolder: "stalls", defaultSelected: ["shelf", "stall-plan"], defaultOpen: "move" },
  video: { defaultFolder: "stalls", defaultFile: "harbour", defaultOpen: "comments" },
  document: { defaultFolder: "kiln", defaultFile: "recipes" },
  deleted: { defaultView: "deleted" },
  empty: { defaultFolder: "old-tests" },
  loading: { loading: true },
  error: { error: "Check your connection, then try again." },
};

const soon = (what: string) => () => void toast(`${what} is a page of your own app`);

/* The one thing that fails on purpose: the third file you add fails the first time, so you can see Retry work. */
let sent = 0;
const failed = new Set<string>();

const upload: NonNullable<StoneFilesScreenProps["onUpload"]> = async (file, { progress, signal }) => {
  const turn = (sent += 1);
  const time = Math.min(9000, 1800 + file.size / 6000);
  const fails = turn % 3 === 0 && !failed.has(file.name);
  for (let part = 0; part < 1; part += 150 / time) {
    if (signal.aborted) return;
    if (fails && part > 0.6) {
      failed.add(file.name);
      return { error: "The connection dropped." };
    }
    progress(part);
    await later(150);
  }
  progress(1);
  await later(300);
  return ARRIVED[file.id];
};

function StoneFiles() {
  const wide = useWide();
  const { view, picked, picker } = useViews(VIEWS, wide === false ? "above-bar" : "bottom");
  return (
    <>
      <StoneFilesScreen
        key={picked}
        items={ITEMS}
        people={PEOPLE}
        me={ME}
        now={NOW}
        workspace="Fernhollow"
        suggested={SUGGESTED}
        sections={SECTIONS}
        activity={ACTIVITY}
        comments={COMMENTS}
        storage={{ total: 2 * 1024 ** 4, used: 1.27 * 1024 ** 4, href: "/settings/billing" }}
        steps={[
          { label: "Add your first files", done: true },
          { label: "Make a team folder", done: true },
          { label: "Invite the team", done: true },
          { label: "Put it on your computer", done: false, href: "/download" },
        ]}
        links={[
          { label: "Ask for files", href: "/requests", icon: <FileUpIcon /> },
          { label: "Team settings", href: "/settings", icon: <BuildingIcon />, count: 1 },
        ]}
        apps={[
          { label: "To sign", href: "/signatures", icon: <PencilIcon /> },
          { label: "Send a copy", href: "/send", icon: <SendIcon /> },
          { label: "Client rooms", href: "/rooms", icon: <BriefcaseIcon /> },
        ]}
        renderPreview={drawing}
        linkTo={(item) => `/f/${item.id}`}
        onCreate={() => later()}
        onUpdate={() => later()}
        onMove={() => later()}
        onDelete={() => later()}
        onRestore={() => later()}
        onDeleteForever={() => later()}
        onUpload={upload}
        onDownload={(ids) => void toast(ids.length === 1 ? "Your app sends the file here" : `Your app sends ${ids.length} files here`)}
        onSectionsChange={() => later()}
        onReadActivity={() => later()}
        onComment={() => later()}
        onUpdateComment={() => later()}
        onDeleteComment={() => later()}
        onInvite={() => later()}
        onInstallApp={soon("The download")}
        onSignOut={soon("Signing out")}
        onNavigate={(href) => soon(href)()}
        onRetry={() => void toast("Your app loads the files again")}
        appName="Plain"
        logo={
          <svg viewBox="0 0 30 26" width="30" height="26" aria-hidden fill="currentColor">
            <circle cx="9.5" cy="13" r="9" />
            <path d="M21 4h2a7 7 0 0 1 7 7v4a7 7 0 0 1-7 7h-2Z" />
          </svg>
        }
        {...STARTS[view]}
      />
      {picker}
    </>
  );
}

export default function StoneFilesScreenPreview() {
  return (
    <Asked>
      <Fresh>
        <StoneFiles />
      </Fresh>
    </Asked>
  );
}
