/*
 * How to connect the MCP server from each client. Plain data, so the setup
 * dialog on a component page and the docs page print the same thing.
 *
 * Check a client's own docs before changing a command here. These follow
 * each vendor's published setup for a remote (Streamable HTTP) server, and
 * `docs` is the page each one was checked against.
 */
import { MCP_URL } from "@/lib/site";

export type McpClient = {
  id: string;
  label: string;
  /** One or two sentences above the snippets. */
  text: string;
  blocks: { name: string; code: string }[];
  /** A link that adds the server in one click, or opens the page to add it, where the client has one. */
  link?: { label: string; href: string };
  /** The client's own setup docs, where the steps above were checked. */
  docs: string;
};

const json = (value: unknown) => JSON.stringify(value, null, 2);

export const MCP_CLIENTS: McpClient[] = [
  {
    id: "claude-code",
    label: "Claude Code",
    text: "Run this in the project. Add --scope project to write it to .mcp.json, so everyone on the repo gets it.",
    blocks: [
      { name: "terminal", code: `claude mcp add --transport http plain ${MCP_URL}` },
      { name: ".mcp.json", code: json({ mcpServers: { plain: { type: "http", url: MCP_URL } } }) },
    ],
    docs: "https://code.claude.com/docs/en/mcp",
  },
  {
    id: "grok-build",
    label: "Grok Build",
    text: "Grok Build is the new name for Cursor, and it reads the same files. Use the button, or add this to .cursor/mcp.json in the project. ~/.cursor/mcp.json covers every project. In the terminal app, run the command.",
    link: {
      label: "Add to Grok Build",
      href: `cursor://anysphere.cursor-deeplink/mcp/install?name=plain&config=${encodeURIComponent(btoa(JSON.stringify({ url: MCP_URL })))}`,
    },
    blocks: [
      { name: ".cursor/mcp.json", code: json({ mcpServers: { plain: { url: MCP_URL } } }) },
      { name: "terminal", code: `grok mcp add --transport http plain ${MCP_URL}` },
    ],
    docs: "https://docs.grok.com/build/agents-window/mcp",
  },
  {
    id: "vscode",
    label: "VS Code",
    text: "Add this to .vscode/mcp.json, or run the command. You can also run MCP: Add Server from the Command Palette, choose HTTP and paste the URL.",
    blocks: [
      { name: ".vscode/mcp.json", code: json({ servers: { plain: { type: "http", url: MCP_URL } } }) },
      { name: "terminal", code: `code --add-mcp '${JSON.stringify({ name: "plain", type: "http", url: MCP_URL })}'` },
    ],
    docs: "https://code.visualstudio.com/docs/agents/reference/mcp-configuration",
  },
  {
    id: "codex",
    label: "Codex",
    text: "Run the command, or add the block to ~/.codex/config.toml. In the app, open Settings, then MCP servers, choose Add server and Streamable HTTP, and paste the URL.",
    blocks: [
      { name: "terminal", code: `codex mcp add plain --url ${MCP_URL}` },
      { name: "~/.codex/config.toml", code: `[mcp_servers.plain]\nurl = "${MCP_URL}"` },
    ],
    docs: "https://learn.chatgpt.com/docs/extend/mcp?surface=cli",
  },
  {
    id: "devin",
    label: "Devin Desktop",
    text: "Devin Desktop is the new name for Windsurf. Run the command with the Devin CLI, or choose Open MCP config file in the MCP menu in Cascade and add the block. The app and the CLI read the same file.",
    blocks: [
      { name: "terminal", code: `devin mcp add -s user plain ${MCP_URL}` },
      { name: "mcp_config.json", code: json({ mcpServers: { plain: { url: MCP_URL, transport: "http" } } }) },
    ],
    docs: "https://docs.devin.ai/cli/extensibility/mcp/configuration",
  },
  {
    id: "gemini",
    label: "Gemini CLI",
    text: "Run the command, or add the block to ~/.gemini/settings.json.",
    blocks: [
      { name: "terminal", code: `gemini mcp add --transport http plain ${MCP_URL}` },
      { name: "~/.gemini/settings.json", code: json({ mcpServers: { plain: { httpUrl: MCP_URL } } }) },
    ],
    docs: "https://geminicli.com/docs/tools/mcp-server/",
  },
  {
    id: "claude",
    label: "Claude",
    text: "Use the button, or in Claude on the web or the desktop app open Customize, then Connectors, choose Add and then Add custom connector, and paste this URL. Set the sign in method to No sign-in. On Team and Enterprise plans an Owner adds it under Organization settings, then Connectors. Free plans allow one custom connector.",
    link: {
      label: "Add to Claude",
      href: `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Plain&connectorUrl=${encodeURIComponent(MCP_URL)}`,
    },
    blocks: [{ name: "URL", code: MCP_URL }],
    docs: "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp",
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    text: "Open ChatGPT Plugins, select the plus button, then Add custom MCP server. Name it Plain, paste this URL as the Server URL, choose No authentication, confirm the warning, then Create as a plugin. Install the plugin before you use it in a chat.",
    link: { label: "Open ChatGPT Plugins", href: "https://chatgpt.com/plugins" },
    blocks: [{ name: "URL", code: MCP_URL }],
    docs: "https://developers.openai.com/api/docs/guides/custom-mcp-server",
  },
  {
    id: "other",
    label: "Other",
    text: "Any client that speaks Streamable HTTP takes the URL as it is, with no key. A client that can only start a local server can bridge to it with mcp-remote.",
    blocks: [
      { name: "URL", code: MCP_URL },
      { name: "mcp.json", code: json({ mcpServers: { plain: { command: "npx", args: ["-y", "mcp-remote", MCP_URL] } } }) },
    ],
    docs: "https://www.npmjs.com/package/mcp-remote",
  },
];

/** The clients that take one command in the terminal, for the home and pricing pages. */
export const terminalClients = () =>
  ["claude-code", "codex", "grok-build", "gemini", "vscode"].flatMap((id) => {
    const client = MCP_CLIENTS.find((one) => one.id === id);
    const code = client?.blocks.find((block) => block.name === "terminal")?.code;
    return client && code ? { id, label: client.label, code } : [];
  });
