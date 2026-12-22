import * as button from "./button";
import * as buttonGroup from "./button-group";
import * as copyButton from "./copy-button";
import * as kbd from "./kbd";
import * as toggle from "./toggle";
import * as toggleGroup from "./toggle-group";

/* The example modules for the actions components, keyed by component name. */
export const EXAMPLES: Record<string, Record<string, React.ComponentType>> = {
  button,
  "button-group": buttonGroup,
  "copy-button": copyButton,
  kbd,
  toggle,
  "toggle-group": toggleGroup,
};
