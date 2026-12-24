import * as logView from "./log-view";
import * as diffView from "./diff-view";
import * as codeEditor from "./code-editor";
import * as jsonTree from "./json-tree";
import * as dataGrid from "./data-grid";

/* The example modules for the code and data components, keyed by component name. */
export const EXAMPLES: Record<string, Record<string, React.ComponentType>> = {
  "log-view": logView,
  "diff-view": diffView,
  "code-editor": codeEditor,
  "json-tree": jsonTree,
  "data-grid": dataGrid,
};
