import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M2.75 1.5h2.5c.78 0 1.25 .48 1.25 1.25v2.5c0 .78-.47 1.25-1.25 1.25h-2.5c-.77 0-1.25-.47-1.25-1.25v-2.5c0-.77 .48-1.25 1.25-1.25Z" },
  { part: "two", as: "body", d: "M10.75 1.5h2.5c.78 0 1.25 .48 1.25 1.25v2.5c0 .78-.47 1.25-1.25 1.25h-2.5c-.77 0-1.25-.47-1.25-1.25v-2.5c0-.77 .48-1.25 1.25-1.25Z" },
  { part: "three", as: "body", d: "M2.75 9.5h2.5c.78 0 1.25 .48 1.25 1.25v2.5c0 .78-.47 1.25-1.25 1.25h-2.5c-.77 0-1.25-.47-1.25-1.25v-2.5c0-.77 .48-1.25 1.25-1.25Z" },
  { part: "one", as: "dot", d: "M4.7 4a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "two", as: "dot", d: "M12.7 4a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "three", as: "dot", d: "M4.7 12a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "bits", as: "line", d: "M9.5 9.5v1.75M12 9.5h2.5M14.5 12v2.5M9.5 13.75v.75h2.25M12 12v.1", stone: true },
]

/* The three corners pop one after the other, and the code fills in. */
const motion: IconMotion = {
  one: pop(0.86, "4px 4px"),
  two: pop(0.86, "12px 4px", { delay: 60 }),
  three: pop(0.86, "4px 12px", { delay: 120 }),
  bits: pop(0.8, "12px 12px", { delay: 180 }),
}

function QrCodeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { QrCodeIcon }
