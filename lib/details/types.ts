/*
 * The longer guide on each component page, past the props: when not to use
 * it, extra examples, keys, screen readers, motion, small screens, rules for
 * agents and related components. One file per category, keyed by name.
 */

export type Example = {
  /** The name of the exported function in components/docs/examples/<component>.tsx. */
  id: string;
  title: string;
  /** One sentence on what the example shows. */
  text: string;
};

export type Details = {
  /** When not to use it. `use` names the Plain component to reach for instead. */
  avoid: { text: string; use?: string }[];
  /** Two to four extra live examples. */
  examples: Example[];
  /** Keys it answers to, as [keys, what happens]. Empty when it takes no keys of its own. Keys are joined with " " and alternatives with " / ", like "Shift Tab" or "Enter / Space". */
  keyboard: [keys: string, action: string][];
  /** What a screen reader hears and what the component does for it. */
  a11y: string[];
  /** How it moves, and what changes under reduced motion. */
  motion: string[];
  /** How it behaves on a phone or a narrow container. */
  responsive: string[];
  /** Rules for a coding agent using it. */
  ai: string[];
  /** Names of related Plain components. */
  related: string[];
};
