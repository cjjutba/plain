import { Icon, pop, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M8 6v2M3.75 10V9c0-.65.35-1 1-1h6.5c.65 0 1 .35 1 1v1" },
  { part: "top", as: "body", d: "M7 1.5h2c.78 0 1.25 .48 1.25 1.25v2c0 .78-.47 1.25-1.25 1.25h-2c-.77 0-1.25-.47-1.25-1.25v-2c0-.77 .48-1.25 1.25-1.25Z", joined: true, stone: true },
  { part: "low", as: "body", d: "M2.75 10h2c.78 0 1.25 .48 1.25 1.25v2c0 .78-.47 1.25-1.25 1.25h-2c-.77 0-1.25-.47-1.25-1.25v-2c0-.77 .48-1.25 1.25-1.25Z", low: true, joined: true },
  { part: "low", as: "body", d: "M11.25 10h2c.78 0 1.25 .48 1.25 1.25v2c0 .78-.47 1.25-1.25 1.25h-2c-.77 0-1.25-.47-1.25-1.25v-2c0-.77 .48-1.25 1.25-1.25Z", low: true, joined: true },
]

/* The signal goes down to the others. */
const motion: IconMotion = {
  top: pop(1.08, "8px 6px"),
  low: stretchY(1.14, "8px 10px", { delay: 150 }),
}

function NetworkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NetworkIcon }
