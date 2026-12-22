import * as breadcrumb from "./breadcrumb";
import * as menubar from "./menubar";
import * as navigationMenu from "./navigation-menu";
import * as pagination from "./pagination";
import * as sidebar from "./sidebar";
import * as stepper from "./stepper";
import * as tabs from "./tabs";

/* The example modules for the navigation components, keyed by component name. */
export const EXAMPLES: Record<string, Record<string, React.ComponentType>> = {
  breadcrumb,
  menubar,
  "navigation-menu": navigationMenu,
  pagination,
  sidebar,
  stepper,
  tabs,
};
