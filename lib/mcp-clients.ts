/*
 * How to connect the MCP server from each client. Plain data, so the setup
 * dialog on a component page and the docs page print the same thing.
 *
 * Check a client's own docs before changing a command here. These follow
 * each vendor's published setup for a remote (Streamable HTTP) server.
 */
import { MCP_URL } from "@/lib/site";

export type McpClient = {
  id: string;
  label: string;
  /** One or two sentences above the snippets. */
  text: string;
  blocks: { name: string; code: string }[];
  /** A link that adds the server in one click, where the client has one. */
  link?: { label: string; href: string };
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
  },
  {
    id: "cursor",
    label: "Cursor",
    text: "Use the button, or add this to .cursor/mcp.json in the project. ~/.cursor/mcp.json covers every project.",
    link: {
      label: "Add to Cursor",
      href: `cursor://anysphere.cursor-deeplink/mcp/install?name=plain&config=${encodeURIComponent(btoa(JSON.stringify({ url: MCP_URL })))}`,
    },
    blocks: [{ name: ".cursor/mcp.json", code: json({ mcpServers: { plain: { url: MCP_URL } } }) }],
  },
  {
    id: "vscode",
    label: "VS Code",
    text: "For GitHub Copilot in agent mode. Add this to .vscode/mcp.json, or run the command.",
    blocks: [
      { name: ".vscode/mcp.json", code: json({ servers: { plain: { type: "http", url: MCP_URL } } }) },
      { name: "terminal", code: `code --add-mcp '${JSON.stringify({ name: "plain", type: "http", url: MCP_URL })}'` },
    ],
  },
  {
    id: "codex",
    label: "Codex",
    text: "Run the command, or add the block to ~/.codex/config.toml.",
    blocks: [
      { name: "terminal", code: `codex mcp add plain --url ${MCP_URL}` },
      { name: "~/.codex/config.toml", code: `[mcp_servers.plain]\nurl = "${MCP_URL}"` },
    ],
  },
  {
    id: "gemini",
    label: "Gemini CLI",
    text: "Run the command, or add the block to ~/.gemini/settings.json.",
    blocks: [
      { name: "terminal", code: `gemini mcp add --transport http plain ${MCP_URL}` },
      { name: "~/.gemini/settings.json", code: json({ mcpServers: { plain: { httpUrl: MCP_URL } } }) },
    ],
  },
  {
    id: "claude",
    label: "Claude",
    text: "In Claude on the web or the desktop app, open Settings, then Connectors, and choose Add custom connector. Name it Plain and paste this URL.",
    blocks: [{ name: "URL", code: MCP_URL }],
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    text: "Turn on developer mode under Settings, Apps and connectors, Advanced settings. Then create a connector named Plain with this URL and no authentication.",
    blocks: [{ name: "URL", code: MCP_URL }],
  },
  {
    id: "other",
    label: "Other",
    text: "Any client that speaks Streamable HTTP takes the URL as it is, with no key. A client that can only start a local server can bridge to it with mcp-remote.",
    blocks: [
      { name: "URL", code: MCP_URL },
      { name: "mcp.json", code: json({ mcpServers: { plain: { command: "npx", args: ["-y", "mcp-remote", MCP_URL] } } }) },
    ],
  },
];
