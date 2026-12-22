import type { ShellOptions } from "@/components/blocks/app-shell";

/** The made-up person and workspaces around every screen demo. */
export const SHELL: ShellOptions = {
  user: { name: "Jo Rivera", email: "jo@acme.dev" },
  workspaces: ["Acme", "Northwind"],
  counts: { "/inbox": 4 },
  onAccount: () => {},
  onSignOut: () => {},
};
