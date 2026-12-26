import { Icon, pop, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M6.75 1.5h2.5c.78 0 1.25 .48 1.25 1.25v1.5c0 .78-.47 1.25-1.25 1.25h-2.5c-.77 0-1.25-.47-1.25-1.25v-1.5c0-.77 .48-1.25 1.25-1.25Z", joined: true, stone: true },
  { part: "lines", as: "line", d: "M8 5.5v2.75M3.5 10.5v-.75c0-1 .5-1.5 1.5-1.5h6c1 0 1.5.5 1.5 1.5v.75" },
  { part: "team", as: "body", d: "M2.75 10.5h1.5c.78 0 1.25 .48 1.25 1.25v1.5c0 .78-.47 1.25-1.25 1.25h-1.5c-.77 0-1.25-.47-1.25-1.25v-1.5c0-.77 .48-1.25 1.25-1.25Z", low: true, joined: true },
  { part: "team", as: "body", d: "M11.75 10.5h1.5c.78 0 1.25 .48 1.25 1.25v1.5c0 .78-.47 1.25-1.25 1.25h-1.5c-.77 0-1.25-.47-1.25-1.25v-1.5c0-.77 .48-1.25 1.25-1.25Z", low: true, joined: true },
]

/* The branches grow down. */
const motion: IconMotion = {
  top: pop(1.08, "8px 5.5px"),
  team: stretchY(1.14, "8px 10.5px", { delay: 130 }),
}

function OrgChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OrgChartIcon }
