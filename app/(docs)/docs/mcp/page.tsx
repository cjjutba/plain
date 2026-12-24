import type { Metadata } from "next";
import { Fragment } from "react";

import { DocPage, docMeta } from "@/components/docs/doc";
import { McpSetup } from "@/components/docs/mcp-setup";
import { A, List, Sub, Table } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Command } from "@/components/site/copy";
import { Code } from "@/components/site/frame";
import { BLOCK_COUNT } from "@/lib/blocks";
import { COUNT } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";
import { SCREEN_COUNT } from "@/lib/screens";
import { COMPONENT_URI, JSON_TOOLS, PROMPT, RESOURCES, TOOLS, TOOL_COUNT } from "@/lib/mcp-tools";
import { MCP_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = docMeta("/docs/mcp");

const ASK = [
  "What does Plain have for picking a date range?",
  "Add the Plain data table and build an invoices list with it.",
  "Build a settings page with Plain. Follow its design rules.",
  "Which Plain component should I use to confirm a delete?",
  "Set up Plain in this project.",
];

const LIST_TOOLS = `curl -s ${MCP_URL} \\
  -H "Content-Type: application/json" \\
  -H "Accept: application/json, text/event-stream" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'`;

export default function Page() {
  return (
    <DocPage
      href="/docs/mcp"
      top={<Command value={MCP_URL} className="[&>span:first-child]:hidden" />}
      sections={[
        {
          id: "about",
          title: "What it does",
          body: (
            <>
              <p>
                Plain has its own MCP server. Connect it once and your coding agent can search the {COUNT} components, {BLOCK_COUNT} blocks,{" "}
                {SCREEN_COUNT} screens and {ICONS.length} icons, read the props and source of any of them, get the install command, and read the
                design rules before it lays out a screen. The agent stops guessing props, because it reads them.
              </p>
              <List
                items={[
                  "One URL, over Streamable HTTP. There is nothing to install and nothing to run.",
                  "No key and no sign-in.",
                  "Read only. It returns the same text as these docs and cannot change anything in your project. Your agent runs the install command itself.",
                  "It keeps no state, so every request stands alone.",
                ]}
              />
            </>
          ),
        },
        {
          id: "connect",
          title: "Connect it",
          body: (
            <>
              <p>
                Pick your client. Each one needs the URL above and the name <Code>plain</Code>. Restart the agent afterwards, or reload its tools.
              </p>
              <McpSetup />
            </>
          ),
        },
        {
          id: "ask",
          title: "What to ask",
          body: (
            <>
              <p>The server tells the agent when to use it, so you can ask in plain words.</p>
              <List items={ASK} />
            </>
          ),
        },
        {
          id: "tools",
          title: `The ${TOOL_COUNT} tools`,
          body: (
            <>
              <p>
                Every tool only reads. Each call returns markdown, and these {JSON_TOOLS.length} also return the same data as JSON:{" "}
                {JSON_TOOLS.map((name, i) => (
                  <Fragment key={name}>
                    {i > 0 && (i === JSON_TOOLS.length - 1 ? " and " : ", ")}
                    <Code>{name}</Code>
                  </Fragment>
                ))}
                .
              </p>
              <Table head={["Tool", "Arguments", "What comes back"]} cols={["25%", "27%", "48%"]}>
                {TOOLS.map((t) => (
                  <tr key={t.name}>
                    <td className="font-mono text-[12.5px] break-words text-ink">{t.name}</td>
                    <td className="font-mono text-[12px] leading-relaxed break-words">
                      {t.args.length ? (
                        t.args.map(([name, type]) => (
                          <span key={name} className="block">
                            <span className="text-ink">{name}</span>: {type}
                          </span>
                        ))
                      ) : (
                        <span className="font-sans text-[14px] text-ink-2">none</span>
                      )}
                    </td>
                    <td>{t.description}</td>
                  </tr>
                ))}
              </Table>
            </>
          ),
        },
        {
          id: "resources",
          title: "Resources and a prompt",
          body: (
            <>
              <p>Clients that let you attach context by hand can read the same text as resources.</p>
              <Table head={["URI", "What it is"]} cols={["38%", "62%"]}>
                {RESOURCES.map((r) => (
                  <tr key={r.uri}>
                    <td className="font-mono text-[12.5px] break-words text-ink">{r.uri}</td>
                    <td>{r.description}</td>
                  </tr>
                ))}
                <tr>
                  <td className="font-mono text-[12.5px] break-words text-ink">{COMPONENT_URI}</td>
                  <td>One component, with its props, usage, notes and source. The server lists all {COUNT}.</td>
                </tr>
              </Table>
              <p>
                There is one prompt, <Code>{PROMPT.name}</Code>. It takes a <Code>task</Code> and walks the agent through the rules, the search, the
                component docs and the install, in that order. Clients that show prompts as slash commands list it there.
              </p>
            </>
          ),
        },
        {
          id: "check",
          title: "Check the connection",
          body: (
            <>
              <p>
                Ask your agent which Plain tools it has. It should name the {TOOL_COUNT} above. To test the server without an agent, call it with
                curl.
              </p>
              <Snippet name="terminal" lang="bash" code={LIST_TOOLS} />
              <p>
                The <A href="https://github.com/modelcontextprotocol/inspector">MCP inspector</A> does the same with a screen. Start it, choose
                Streamable HTTP and paste the URL.
              </p>
              <Snippet name="terminal" lang="bash" code="npx @modelcontextprotocol/inspector" />
            </>
          ),
        },
        {
          id: "text",
          title: "Without MCP",
          body: (
            <>
              <p>An agent that can fetch a URL can read the kit with no setup at all.</p>
              <Sub title="llms.txt">
                <p>
                  <Code>{SITE_URL}/llms.txt</Code> is the index: what Plain is, how to install it, and a link to every page.
                </p>
              </Sub>
              <Sub title="Any part as markdown">
                <p>
                  Add <Code>.md</Code> to the URL of a component, a block, a screen or an icon. <Code>{SITE_URL}/components/button.md</Code> is the
                  button page as markdown, with the props, the usage and the source.
                </p>
              </Sub>
              <Sub title="The registry">
                <p>
                  <Code>{SITE_URL}/r/button.json</Code> is the registry item the shadcn CLI reads, with the file, its npm packages and the Plain
                  parts it needs.
                </p>
              </Sub>
              <p>
                <A href="/docs/ai-agents">Using with AI agents</A> covers the buttons on each page and the rules to paste into{" "}
                <Code>AGENTS.md</Code>.
              </p>
            </>
          ),
        },
        {
          id: "trouble",
          title: "If it does not connect",
          body: (
            <List
              items={[
                <>
                  Use the transport called Streamable HTTP, or <Code>http</Code>. The server does not speak the older SSE transport.
                </>,
                "Leave authentication off. A client that insists on OAuth will fail, because there is nothing to sign in to.",
                <>
                  A client that only starts local servers needs a bridge. The Other tab above has the <Code>mcp-remote</Code> config.
                </>,
                "Opening the URL in a browser brings you to this page. That is expected. The server answers POST requests.",
              ]}
            />
          ),
        },
      ]}
    />
  );
}
