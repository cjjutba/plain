"use client";

import dynamic from "next/dynamic";
import { Suspense, type ComponentType } from "react";

/*
 * One module per demo, loaded by name. A page that shows one component gets the
 * code of that component and not of the others.
 * This file has to stay a client component. A server page that imports the
 * list would send every one of them.
 */
const DEMOS: Record<string, ComponentType> = {
  button: dynamic(() => import("./button")),
  "copy-button": dynamic(() => import("./copy-button")),
  "toggle-group": dynamic(() => import("./toggle-group")),
  kbd: dynamic(() => import("./kbd")),
  input: dynamic(() => import("./input")),
  textarea: dynamic(() => import("./textarea")),
  label: dynamic(() => import("./label")),
  select: dynamic(() => import("./select")),
  checkbox: dynamic(() => import("./checkbox")),
  switch: dynamic(() => import("./switch")),
  dialog: dynamic(() => import("./dialog")),
  sheet: dynamic(() => import("./sheet")),
  popover: dynamic(() => import("./popover")),
  "dropdown-menu": dynamic(() => import("./dropdown-menu")),
  tooltip: dynamic(() => import("./tooltip")),
  command: dynamic(() => import("./command")),
  toast: dynamic(() => import("./toast")),
  tabs: dynamic(() => import("./tabs")),
  breadcrumb: dynamic(() => import("./breadcrumb")),
  sidebar: dynamic(() => import("./sidebar")),
  badge: dynamic(() => import("./badge")),
  avatar: dynamic(() => import("./avatar")),
  card: dynamic(() => import("./card")),
  alert: dynamic(() => import("./alert")),
  accordion: dynamic(() => import("./accordion")),
  collapsible: dynamic(() => import("./collapsible")),
  "code-block": dynamic(() => import("./code-block")),
  "log-view": dynamic(() => import("./log-view")),
  "diff-view": dynamic(() => import("./diff-view")),
  "code-editor": dynamic(() => import("./code-editor")),
  "json-tree": dynamic(() => import("./json-tree")),
  "data-grid": dynamic(() => import("./data-grid")),
  skeleton: dynamic(() => import("./skeleton")),
  separator: dynamic(() => import("./separator")),
  "scroll-area": dynamic(() => import("./scroll-area")),
  field: dynamic(() => import("./field")),
  "radio-group": dynamic(() => import("./radio-group")),
  slider: dynamic(() => import("./slider")),
  "number-field": dynamic(() => import("./number-field")),
  "input-otp": dynamic(() => import("./input-otp")),
  "input-group": dynamic(() => import("./input-group")),
  "search-field": dynamic(() => import("./search-field")),
  combobox: dynamic(() => import("./combobox")),
  autocomplete: dynamic(() => import("./autocomplete")),
  "tag-input": dynamic(() => import("./tag-input")),
  calendar: dynamic(() => import("./calendar")),
  "date-picker": dynamic(() => import("./date-picker")),
  "file-upload": dynamic(() => import("./file-upload")),
  form: dynamic(() => import("./form")),
  composer: dynamic(() => import("./composer")),
  "button-group": dynamic(() => import("./button-group")),
  toggle: dynamic(() => import("./toggle")),
  "alert-dialog": dynamic(() => import("./alert-dialog")),
  "hover-card": dynamic(() => import("./hover-card")),
  drawer: dynamic(() => import("./drawer")),
  "context-menu": dynamic(() => import("./context-menu")),
  pagination: dynamic(() => import("./pagination")),
  "navigation-menu": dynamic(() => import("./navigation-menu")),
  menubar: dynamic(() => import("./menubar")),
  stepper: dynamic(() => import("./stepper")),
  table: dynamic(() => import("./table")),
  "data-table": dynamic(() => import("./data-table")),
  spinner: dynamic(() => import("./spinner")),
  progress: dynamic(() => import("./progress")),
  meter: dynamic(() => import("./meter")),
  "empty-state": dynamic(() => import("./empty-state")),
  stat: dynamic(() => import("./stat")),
  timeline: dynamic(() => import("./timeline")),
  "tree-view": dynamic(() => import("./tree-view")),
  carousel: dynamic(() => import("./carousel")),
  resizable: dynamic(() => import("./resizable")),
};

/** The live preview for one component, by registry name. The page opens without waiting for its code. */
export function Demo({ name }: { name: string }) {
  const Preview = DEMOS[name];
  return Preview ? (
    <Suspense>
      <Preview />
    </Suspense>
  ) : null;
}
