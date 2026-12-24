import { EXAMPLES as actions } from "./actions";
import { EXAMPLES as code } from "./code";
import { EXAMPLES as display } from "./display";
import { EXAMPLES as displayMore } from "./display-more";
import { EXAMPLES as forms } from "./forms";
import { EXAMPLES as formsMore } from "./forms-more";
import { EXAMPLES as navigation } from "./navigation";
import { EXAMPLES as overlays } from "./overlays";

/* Every example module, keyed by component name. Each module's exports are the examples. */
export const EXAMPLES = { ...actions, ...forms, ...formsMore, ...overlays, ...navigation, ...display, ...displayMore, ...code };
