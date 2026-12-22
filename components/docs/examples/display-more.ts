import * as carousel from "./carousel";
import * as dataTable from "./data-table";
import * as emptyState from "./empty-state";
import * as meter from "./meter";
import * as progress from "./progress";
import * as resizable from "./resizable";
import * as spinner from "./spinner";
import * as stat from "./stat";
import * as table from "./table";
import * as timeline from "./timeline";
import * as treeView from "./tree-view";

/* The example modules for the display-more components, keyed by component name. */
export const EXAMPLES: Record<string, Record<string, React.ComponentType>> = {
  carousel,
  "data-table": dataTable,
  "empty-state": emptyState,
  meter,
  progress,
  resizable,
  spinner,
  stat,
  table,
  timeline,
  "tree-view": treeView,
};
