import * as alertDialog from "./alert-dialog";
import * as command from "./command";
import * as contextMenu from "./context-menu";
import * as dialog from "./dialog";
import * as drawer from "./drawer";
import * as dropdownMenu from "./dropdown-menu";
import * as hoverCard from "./hover-card";
import * as popover from "./popover";
import * as sheet from "./sheet";
import * as toast from "./toast";
import * as tooltip from "./tooltip";

/* The example modules for the overlays components, keyed by component name. */
export const EXAMPLES: Record<string, Record<string, React.ComponentType>> = {
  "alert-dialog": alertDialog,
  command,
  "context-menu": contextMenu,
  dialog,
  drawer,
  "dropdown-menu": dropdownMenu,
  "hover-card": hoverCard,
  popover,
  sheet,
  toast,
  tooltip,
};
