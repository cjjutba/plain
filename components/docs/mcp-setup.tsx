"use client";


import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { PlugSparkleIcon } from "@/components/icons/plug-sparkle";
import { ChatGPTIcon, ClaudeCodeIcon, ClaudeIcon, CodexIcon, CursorIcon, GeminiIcon, VSCodeIcon } from "@/components/site/brand-icons";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MCP_CLIENTS } from "@/lib/mcp-clients";
import { cn } from "@/lib/utils";

const LOGOS: Record<string, React.ComponentType<React.ComponentProps<"svg">>> = {
  "claude-code": ClaudeCodeIcon,
  "grok-build": CursorIcon,
  vscode: VSCodeIcon,
  codex: CodexIcon,
  gemini: GeminiIcon,
  claude: ClaudeIcon,
  chatgpt: ChatGPTIcon,
  other: PlugSparkleIcon,
};

/** How to connect the MCP server, one tab per client. Used on the docs page and in the dialog on a component page. */
export function McpSetup({ className }: { className?: string }) {
  return (
    <Tabs defaultValue={MCP_CLIENTS[0].id} className={cn("min-w-0 gap-4", className)}>
      <TabsList aria-label="Client" className="w-full flex-wrap [&_button]:h-7 [&_button]:gap-2 [&_button]:px-3 [&_button]:text-[13px]">
        {MCP_CLIENTS.map((c) => {
          const Logo = LOGOS[c.id];
          return (
            <TabsTrigger key={c.id} value={c.id}>
              {Logo && <Logo className="size-3.5! text-ink in-data-[state=active]:text-page" />}
              {c.label}
            </TabsTrigger>
          );
        })}
      </TabsList>
      {MCP_CLIENTS.map((c) => (
        <TabsContent key={c.id} value={c.id} className="grid min-w-0 gap-3">
          <p className="text-[14px] leading-relaxed text-ink-2">{c.text}</p>
          {c.link && (
            <Button asChild variant="outline" size="sm" className="w-fit">
              <a href={c.link.href} {...(c.link.href.startsWith("https:") && { target: "_blank", rel: "noreferrer" })}>
                {c.link.label}
                <ArrowUpRightIcon />
              </a>
            </Button>
          )}
          {c.blocks.map((b) => (
            <CodeBlock key={b.name} name={b.name} code={b.code} className="min-w-0" />
          ))}
        </TabsContent>
      ))}
    </Tabs>
  );
}
