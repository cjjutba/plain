"use client";

import { useState } from "react";
import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { BracesIcon } from "@/components/icons/braces";
import { ClipboardIcon } from "@/components/icons/clipboard";
import { ExpandIcon } from "@/components/icons/expand";
import { FileTextIcon } from "@/components/icons/file-text";
import { MessageTextIcon } from "@/components/icons/message-text";
import { MonitorIcon } from "@/components/icons/monitor";
import { MoreIcon } from "@/components/icons/more";
import { PlugSparkleIcon } from "@/components/icons/plug-sparkle";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { TabletIcon } from "@/components/icons/tablet";
import { TerminalIcon } from "@/components/icons/terminal";
import { ChatGPTIcon, ClaudeIcon, CursorIcon, GeminiIcon, V0Icon } from "@/components/site/brand-icons";
import { useCloseOnLeave } from "@/components/site/leave";
import { ModePair } from "@/components/site/look";
import type { Mode } from "@/lib/look";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { StillPictures } from "@/components/site/still";
import { cn } from "@/lib/utils";

import { BlockFrame } from "./block-frame";
import { McpSetup } from "./mcp-setup";
import { loadSource } from "./source";

/* The panel under the bar. Its corners follow the card around it, so the focus outline is not cut off there. */
const PANEL = "rounded-b-[calc(var(--card-radius)-1px)] focus-ring-inset";

/** What the toolbar copies and opens. Built on the server in the component page. */
export type StageAgent = {
  title: string;
  /** The code on the Code tab: a component's example, or where the whole file of a screen is. */
  usage: string | { address: string };
  /** The shadcn command for this component. */
  install: string;
  /** The prompt for the clipboard, with the example in it. */
  prompt: string;
  /** The same prompt without the example, short enough for a URL. */
  link: string;
  /** Path to the page as markdown. */
  markdown: string;
  /** Path to the registry item. */
  registry: string;
};

/*
 * Where each "open in" button goes. The prompt rides in the URL where the
 * product reads one, and it is always on the clipboard too, because not every
 * product fills its box from a link. Gemini has no such link at all.
 */
const PROVIDERS = [
  { id: "claude", label: "Claude", icon: ClaudeIcon, href: (q: string) => `https://claude.ai/new?q=${q}` },
  { id: "chatgpt", label: "ChatGPT", icon: ChatGPTIcon, href: (q: string) => `https://chatgpt.com/?q=${q}` },
  { id: "grok-build", label: "Grok Build", icon: CursorIcon, href: (q: string) => `https://cursor.com/link/prompt?text=${q}` },
  { id: "gemini", label: "Gemini", icon: GeminiIcon, href: () => "https://gemini.google.com/app" },
  { id: "v0", label: "v0", icon: V0Icon, href: (q: string) => `https://v0.app/chat?q=${q}` },
] as const;

/* The widths a block or a screen can be shown at. */
const DEVICES = [
  { id: "desktop", label: "Desktop", icon: MonitorIcon, width: 1280 },
  { id: "tablet", label: "Tablet", icon: TabletIcon, width: 768 },
  { id: "phone", label: "Phone", icon: SmartphoneIcon, width: 390 },
] as const;

async function copy(text: string | Promise<string>, done: string) {
  let missing = false;
  try {
    if (typeof text === "string") await navigator.clipboard.writeText(text);
    else {
      /* A promise inside the item keeps the write tied to the click, which Safari requires. */
      const blob = text.then((t) => new Blob([t], { type: "text/plain" }));
      blob.catch(() => (missing = true));
      await navigator.clipboard.write([new ClipboardItem({ "text/plain": blob })]);
    }
    toast.success(done);
  } catch {
    toast.error(missing ? "Could not load it. Check your connection and try again" : "Could not reach the clipboard");
  }
}

/*
 * The live preview on a component page, with its example code on a second
 * tab. The bar above it hands the component to an AI tool: open it in a chat
 * or an editor with a prompt, connect the MCP server, or copy the code, the
 * install command, the prompt or the whole page as markdown.
 *
 * The page renders the preview and passes it in, so this file holds no demo. A
 * block or a screen passes `frame` instead. Its preview is then a window of its own, at the
 * width of a desktop, a tablet or a phone.
 *
 * The mode switch changes the whole site, because menus and dialogs open
 * outside this box and have to match it. A screen with a look of its own
 * passes `frame.mode`. It starts in that mode, and the switch is then only for
 * its window.
 */
export function Stage({
  name,
  preview,
  code,
  agent,
  frame,
  flush = false,
}: {
  name: string;
  /** The live component. Leave it out with `frame`. */
  preview?: React.ReactNode;
  code: React.ReactNode;
  agent: StageAgent;
  /** Let the preview reach the edges, when it has a layout of its own. */
  flush?: boolean;
  /** Set for a block or a screen: which of the two it is, and the height of its window in pixels. */
  frame?: { height: number; mode?: Mode; still?: StillPictures };
}) {
  const [mcp, setMcp] = useState(false);
  const [more, setMore] = useState(false);
  useCloseOnLeave(mcp, setMcp);
  useCloseOnLeave(more, setMore);
  const [tab, setTab] = useState("preview");
  const [device, setDevice] = useState<string>("");
  const [mode, setMode] = useState(frame?.mode);
  const view = mode ? `/view/${name}?mode=${mode}` : `/view/${name}`;
  const query = encodeURIComponent(agent.link);

  const { usage } = agent;
  const text = typeof usage === "string" ? usage : () => loadSource(usage.address).then((source) => source.text);
  /* The file of a screen is asked for when someone gets near what needs it. One that fails here is asked for again. */
  const ask = typeof usage === "string" ? undefined : () => void loadSource(usage.address).catch(() => {});
  const near = ask && { onPointerEnter: ask };
  /* A finger is never near before it presses. So it also comes once the preview is drawn and has no more to load, unless they save data. */
  const early = ask && (() => (navigator as { connection?: { saveData?: boolean } }).connection?.saveData || ask());

  /* The link opens the tool. The click also puts the full prompt on the clipboard. */
  const hand = (label: string) => () => {
    navigator.clipboard.writeText(agent.prompt).then(
      () => toast.success("Prompt copied", { description: `Paste it if ${label} opens with an empty box.` }),
      () => {},
    );
  };

  return (
    <Tabs value={tab} onValueChange={setTab} className="gap-0 overflow-hidden rounded-(--card-radius) border border-line bg-surface shadow-card">
      <div className="flex h-[52px] items-center gap-2 border-b border-line px-3">
        <TabsList variant="segmented">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code" {...near}>
            Code
          </TabsTrigger>
        </TabsList>

        {frame && tab === "preview" && (
          <ToggleGroup
            type="single"
            aria-label="Preview width"
            value={device || "desktop"}
            onValueChange={(v) => v && setDevice(v)}
            className="hidden lg:inline-flex"
          >
            {DEVICES.map((d) => (
              <ToggleGroupItem key={d.id} value={d.id} aria-label={d.label} title={d.label} className="px-2">
                <d.icon />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        )}

        <div className="ml-auto flex items-center gap-1.5">
          <div role="group" aria-label="Open in an AI tool" className="hidden items-center gap-0.5 md:flex">
            {PROVIDERS.map((p) => (
              <Tooltip key={p.id}>
                <TooltipTrigger asChild>
                  <Button asChild variant="ghost" size="icon-sm" className="text-ink [&_svg]:size-[15px]">
                    <a href={p.href(query)} target="_blank" rel="noopener noreferrer" aria-label={`Copy a prompt and open ${p.label}`} onClick={hand(p.label)}>
                      <p.icon />
                    </a>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Open in {p.label}</TooltipContent>
              </Tooltip>
            ))}
          </div>

          <span aria-hidden className="mx-0.5 hidden h-4 w-px bg-line md:block" />

          <Button variant="ghost" size="sm" aria-label="Connect the MCP server" className="hidden px-2.5 md:inline-flex" onClick={() => setMcp(true)}>
            <PlugSparkleIcon />
            <span className="lg:max-xl:hidden">MCP</span>
          </Button>
          <CopyButton {...near} value={text} label={frame ? "Copy the screen" : "Copy the example code"} size="sm" className="hidden px-2.5 md:inline-flex">
            <span className="lg:max-xl:hidden">Copy</span>
          </CopyButton>

          {/* Where the sidebar leaves less room, these show their icons only. */}
          {frame && (
            <Button asChild variant="ghost" size="sm" className="px-2.5 max-[359px]:hidden">
              <Link href={mode && mode !== frame.mode ? `/try/${name}?mode=${mode}` : `/try/${name}`} prefetch={false} aria-label={`Open ${agent.title} in the whole window`}>
                <ExpandIcon />
                <span className="max-xl:hidden">Full window</span>
              </Link>
            </Button>
          )}

          <DropdownMenu open={more} onOpenChange={setMore}>
            <Tooltip>
              <TooltipTrigger asChild>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon-sm" aria-label="More ways to copy and open">
                    <MoreIcon />
                  </Button>
                </DropdownMenuTrigger>
              </TooltipTrigger>
              <TooltipContent>More</TooltipContent>
            </Tooltip>
            <DropdownMenuContent align="end" className="w-60">
              <DropdownMenuGroup className="md:hidden">
                <DropdownMenuLabel>Open in</DropdownMenuLabel>
                {PROVIDERS.map((p) => (
                  <DropdownMenuItem key={p.id} asChild>
                    <a href={p.href(query)} target="_blank" rel="noopener noreferrer" onClick={hand(p.label)}>
                      <p.icon />
                      {p.label}
                    </a>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => setMcp(true)}>
                  <PlugSparkleIcon />
                  Connect the MCP server
                </DropdownMenuItem>
                <DropdownMenuSeparator />
              </DropdownMenuGroup>
              <DropdownMenuLabel>Copy</DropdownMenuLabel>
              <DropdownMenuItem onSelect={() => copy(typeof text === "string" ? text : text(), "Code copied")}>
                <ClipboardIcon />
                {frame ? "Screen code" : "Example code"}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => copy(agent.install, "Command copied")}>
                <TerminalIcon />
                Install command
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => copy(agent.prompt, "Prompt copied")}>
                <MessageTextIcon />
                Prompt for an agent
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() =>
                  copy(
                    fetch(agent.markdown).then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status))))),
                    "Page copied as markdown",
                  )
                }
              >
                <FileTextIcon />
                Page as markdown
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <a href={agent.markdown} target="_blank" rel="noopener noreferrer">
                  <FileTextIcon />
                  View as markdown
                  <ArrowUpRightIcon className="ml-auto text-ink-3" />
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href={agent.registry} target="_blank" rel="noopener noreferrer">
                  <BracesIcon />
                  Registry JSON
                  <ArrowUpRightIcon className="ml-auto text-ink-3" />
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <ModePair value={mode} onChange={mode && setMode} className="ml-0.5 rounded-[12px] [&_button]:rounded-[9px]" />
        </div>
      </div>

      {frame ? (
        <TabsContent value="preview" className={cn("bg-page", PANEL)}>
          <BlockFrame src={view} title={`${agent.title} preview`} width={DEVICES.find((d) => d.id === device)?.width} height={frame.height} still={frame.still} onDrawn={early} />
        </TabsContent>
      ) : (
        <TabsContent value="preview" className={cn("grid min-h-[380px] grid-cols-1 bg-page", !flush && "place-items-center p-6 sm:p-10", PANEL)}>
          {preview}
        </TabsContent>
      )}
      <TabsContent
        value="code"
        className={cn(
          "[&_[data-slot=code-block]]:rounded-none [&_[data-slot=code-block]]:border-0 [&_[data-slot=code-block]]:shadow-none [&_[data-slot=code-block-code]]:max-h-[480px] [&_[data-slot=code-block-code]]:overflow-y-auto",
          PANEL,
        )}
      >
        {code}
      </TabsContent>

      <Dialog open={mcp} onOpenChange={setMcp}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Connect the MCP server</DialogTitle>
            <DialogDescription>
              One URL gives your coding agent {agent.title} and the rest of the kit: search, props, source and the install command. No key.{" "}
              <Link href="/docs/mcp">Read the docs</Link>
            </DialogDescription>
          </DialogHeader>
          <McpSetup />
        </DialogContent>
      </Dialog>
    </Tabs>
  );
}
