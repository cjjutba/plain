import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List, Sub } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";
import { RULES_SNIPPET } from "@/lib/agent";
import { MCP_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = docMeta("/docs/ai-agents");

export default function Page() {
  return (
    <DocPage
      href="/docs/ai-agents"
      sections={[
        {
          id: "mcp",
          title: "Connect the MCP server",
          body: (
            <>
              <p>
                This is the one to set up if you use a coding agent. Plain&apos;s MCP server at <Code>{MCP_URL}</Code> lets the agent search the
                components, blocks, screens and icons, read their props and source, and get the install command. It has no key.
              </p>
              <Snippet name="terminal" lang="bash" code={`claude mcp add --transport http plain ${MCP_URL}`} />
              <p>
                That line is for Claude Code. <A href="/docs/mcp">MCP server</A> has the setup for Grok Build (formerly Cursor), VS Code, Codex,
                Devin Desktop, Gemini CLI, Claude and ChatGPT, and the list of tools.
              </p>
            </>
          ),
        },
        {
          id: "buttons",
          title: "Open a part in a chat",
          body: (
            <>
              <p>Every component, block, screen and icon page has buttons that hand that part to an AI tool.</p>
              <List
                items={[
                  "The Claude, ChatGPT, Grok Build, Gemini and v0 buttons copy a prompt and open the tool. The prompt says what the part is, gives the install command and a usage example, lists the rules to keep, and links the docs, the markdown and the MCP server. Where the tool takes a prompt from a link, it is already in the box. Where it does not, paste it.",
                  "MCP opens the setup for every client.",
                  "Copy copies the example code.",
                  "The menu beside them copies the install command, the prompt or the whole page as markdown, and links the registry JSON.",
                ]}
              />
            </>
          ),
        },
        {
          id: "text",
          title: "Point an agent at a URL",
          body: (
            <>
              <p>An agent that can fetch a page needs no setup.</p>
              <Sub title="The index">
                <Snippet name="terminal" lang="bash" code={`curl ${SITE_URL}/llms.txt`} />
              </Sub>
              <Sub title="One part, as markdown">
                <Snippet
                  name="terminal"
                  lang="bash"
                  code={`curl ${SITE_URL}/components/dialog.md\ncurl ${SITE_URL}/blocks/app-shell.md\ncurl ${SITE_URL}/screens/meadow-home-screen.md\ncurl ${SITE_URL}/icons/bell.md`}
                />
              </Sub>
              <Sub title="The registry item">
                <Snippet name="terminal" lang="bash" code={`curl ${SITE_URL}/r/dialog.json`} />
              </Sub>
              <p>
                The shadcn CLI has an MCP server too (<Code>npx shadcn@latest mcp init</Code>). It can install from any registry in{" "}
                <Code>components.json</Code>, Plain included, but it cannot read Plain&apos;s props, notes or rules.
              </p>
            </>
          ),
        },
        {
          id: "rules",
          title: "Give the agent the rules",
          body: (
            <>
              <p>
                An agent reaches for gradients and emoji unless you tell it not to. Paste this into <Code>AGENTS.md</Code>, <Code>CLAUDE.md</Code>{" "}
                or your editor&apos;s rules file. With the MCP server connected, the agent can also read the full rules with{" "}
                <Code>get_design_rules</Code>.
              </p>
              <Snippet name="AGENTS.md" lang="text" code={RULES_SNIPPET} />
            </>
          ),
        },
        {
          id: "ask",
          title: "What to ask",
          body: (
            <List
              items={[
                "Which Plain component should I use for a list of filters?",
                "Add the Plain dialog and select, then build a new project form with them.",
                "Build a settings page with Plain. Read its design rules first.",
              ]}
            />
          ),
        },
      ]}
    />
  );
}
