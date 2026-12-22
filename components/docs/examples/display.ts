import * as accordion from "./accordion";
import * as alert from "./alert";
import * as avatar from "./avatar";
import * as badge from "./badge";
import * as card from "./card";
import * as codeBlock from "./code-block";
import * as collapsible from "./collapsible";
import * as scrollArea from "./scroll-area";
import * as separator from "./separator";
import * as skeleton from "./skeleton";

/* The example modules for the display components, keyed by component name. */
export const EXAMPLES: Record<string, Record<string, React.ComponentType>> = {
  badge,
  avatar,
  card,
  alert,
  accordion,
  collapsible,
  "code-block": codeBlock,
  skeleton,
  separator,
  "scroll-area": scrollArea,
};
