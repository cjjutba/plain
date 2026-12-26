"use client";

import dynamic from "next/dynamic";
import { Suspense, type ComponentType } from "react";

/*
 * The live examples, one download per component, so a component page gets its
 * own examples and not the others. This file is a client component for the
 * same reason: a server page that imports them gets all of them.
 */
type Module = Record<string, ComponentType>;

const pick = (examples: Module) =>
  function Example({ id }: { id: string }) {
    const Preview = examples[id];
    return Preview ? <Preview /> : null;
  };

const EXAMPLES: Record<string, ComponentType<{ id: string }>> = {
  accordion: dynamic(() => import("./examples/accordion").then(pick)),
  alert: dynamic(() => import("./examples/alert").then(pick)),
  "alert-dialog": dynamic(() => import("./examples/alert-dialog").then(pick)),
  autocomplete: dynamic(() => import("./examples/autocomplete").then(pick)),
  avatar: dynamic(() => import("./examples/avatar").then(pick)),
  badge: dynamic(() => import("./examples/badge").then(pick)),
  breadcrumb: dynamic(() => import("./examples/breadcrumb").then(pick)),
  button: dynamic(() => import("./examples/button").then(pick)),
  "button-group": dynamic(() => import("./examples/button-group").then(pick)),
  calendar: dynamic(() => import("./examples/calendar").then(pick)),
  card: dynamic(() => import("./examples/card").then(pick)),
  carousel: dynamic(() => import("./examples/carousel").then(pick)),
  checkbox: dynamic(() => import("./examples/checkbox").then(pick)),
  "code-block": dynamic(() => import("./examples/code-block").then(pick)),
  "log-view": dynamic(() => import("./examples/log-view").then(pick)),
  "diff-view": dynamic(() => import("./examples/diff-view").then(pick)),
  "code-editor": dynamic(() => import("./examples/code-editor").then(pick)),
  "json-tree": dynamic(() => import("./examples/json-tree").then(pick)),
  "data-grid": dynamic(() => import("./examples/data-grid").then(pick)),
  collapsible: dynamic(() => import("./examples/collapsible").then(pick)),
  combobox: dynamic(() => import("./examples/combobox").then(pick)),
  command: dynamic(() => import("./examples/command").then(pick)),
  composer: dynamic(() => import("./examples/composer").then(pick)),
  "context-menu": dynamic(() => import("./examples/context-menu").then(pick)),
  "copy-button": dynamic(() => import("./examples/copy-button").then(pick)),
  "data-table": dynamic(() => import("./examples/data-table").then(pick)),
  "date-picker": dynamic(() => import("./examples/date-picker").then(pick)),
  dialog: dynamic(() => import("./examples/dialog").then(pick)),
  drawer: dynamic(() => import("./examples/drawer").then(pick)),
  "dropdown-menu": dynamic(() => import("./examples/dropdown-menu").then(pick)),
  "empty-state": dynamic(() => import("./examples/empty-state").then(pick)),
  field: dynamic(() => import("./examples/field").then(pick)),
  "file-upload": dynamic(() => import("./examples/file-upload").then(pick)),
  form: dynamic(() => import("./examples/form").then(pick)),
  "hover-card": dynamic(() => import("./examples/hover-card").then(pick)),
  input: dynamic(() => import("./examples/input").then(pick)),
  "input-group": dynamic(() => import("./examples/input-group").then(pick)),
  "input-otp": dynamic(() => import("./examples/input-otp").then(pick)),
  kbd: dynamic(() => import("./examples/kbd").then(pick)),
  label: dynamic(() => import("./examples/label").then(pick)),
  menubar: dynamic(() => import("./examples/menubar").then(pick)),
  meter: dynamic(() => import("./examples/meter").then(pick)),
  "navigation-menu": dynamic(() => import("./examples/navigation-menu").then(pick)),
  "number-field": dynamic(() => import("./examples/number-field").then(pick)),
  pagination: dynamic(() => import("./examples/pagination").then(pick)),
  popover: dynamic(() => import("./examples/popover").then(pick)),
  progress: dynamic(() => import("./examples/progress").then(pick)),
  "radio-group": dynamic(() => import("./examples/radio-group").then(pick)),
  resizable: dynamic(() => import("./examples/resizable").then(pick)),
  "scroll-area": dynamic(() => import("./examples/scroll-area").then(pick)),
  "search-field": dynamic(() => import("./examples/search-field").then(pick)),
  select: dynamic(() => import("./examples/select").then(pick)),
  separator: dynamic(() => import("./examples/separator").then(pick)),
  sheet: dynamic(() => import("./examples/sheet").then(pick)),
  sidebar: dynamic(() => import("./examples/sidebar").then(pick)),
  skeleton: dynamic(() => import("./examples/skeleton").then(pick)),
  slider: dynamic(() => import("./examples/slider").then(pick)),
  spinner: dynamic(() => import("./examples/spinner").then(pick)),
  stat: dynamic(() => import("./examples/stat").then(pick)),
  stepper: dynamic(() => import("./examples/stepper").then(pick)),
  switch: dynamic(() => import("./examples/switch").then(pick)),
  table: dynamic(() => import("./examples/table").then(pick)),
  tabs: dynamic(() => import("./examples/tabs").then(pick)),
  "tag-input": dynamic(() => import("./examples/tag-input").then(pick)),
  textarea: dynamic(() => import("./examples/textarea").then(pick)),
  timeline: dynamic(() => import("./examples/timeline").then(pick)),
  toast: dynamic(() => import("./examples/toast").then(pick)),
  toggle: dynamic(() => import("./examples/toggle").then(pick)),
  "toggle-group": dynamic(() => import("./examples/toggle-group").then(pick)),
  tooltip: dynamic(() => import("./examples/tooltip").then(pick)),
  "tree-view": dynamic(() => import("./examples/tree-view").then(pick)),
};

/** One live example of a component, by the component's registry name and the name of the exported function. */
export function Example({ component, id }: { component: string; id: string }) {
  const Examples = EXAMPLES[component];
  return Examples ? (
    <Suspense>
      <Examples id={id} />
    </Suspense>
  ) : null;
}
