import { Icon, pop, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "links", as: "line", d: "M8 5.5V6.65M4.75 9.5H3.5v2.5M11.25 9.5h1.25v2.5" },
  { part: "start", as: "body", d: "M6.5 1.5h3c.78 0 1.25 .48 1.25 1.25v1.5c0 .78-.47 1.25-1.25 1.25h-3c-.77 0-1.25-.47-1.25-1.25v-1.5c0-.77 .48-1.25 1.25-1.25Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M8.57 7.17l1.77 1.77c.35 .35 .35 .78 0 1.13l-1.77 1.77c-.35 .35-.78 .35-1.13 0l-1.77-1.77c-.35-.35-.35-.78 0-1.13l1.77-1.77c.35-.35 .78-.35 1.13 0Z", joined: true, stone: true },
  { part: "ends", as: "body", d: "M2.4 12h2.2c.56 0 .9 .34 .9 .9v.7c0 .56-.34 .9-.9 .9h-2.2c-.56 0-.9-.34-.9-.9v-.7c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
  { part: "ends", as: "body", d: "M11.4 12h2.2c.56 0 .9 .34 .9 .9v.7c0 .56-.34 .9-.9 .9h-2.2c-.56 0-.9-.34-.9-.9v-.7c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
]

/* It moves to the next step. */
const motion: IconMotion = {
  start: pop(1.07, "8px 5.5px"),
  mark: pop(1.1, "8px 9.5px", { delay: 90 }),
  ends: stretchY(1.14, "8px 12px", { delay: 180 }),
}

function FlowchartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlowchartIcon }
