import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M6 3.3V2.75c0-.85.4-1.25 1.25-1.25h1.5c.85 0 1.25.4 1.25 1.25v.55" },
  { part: "bag", as: "body", d: "M8 3c3.1 0 5 1.9 5 4.9V12c0 1.65-.85 2.5-2.5 2.5h-5C3.85 14.5 3 13.65 3 12V7.9C3 4.9 4.9 3 8 3Z", low: true, joined: true },
  { part: "line", as: "line", d: "M6.25 6.75h3.5", cut: true },
  { part: "pocket", as: "line", d: "M5.5 14.25V11c0-.85.4-1.25 1.25-1.25h2.5c.85 0 1.25.4 1.25 1.25v3.25", cut: true, stone: true },
]

/* It is swung on. */
const motion: IconMotion = {
  handle: swing(8, "8px 1.5px"),
  bag: swing(8, "8px 1.5px"),
  line: swing(8, "8px 1.5px"),
  pocket: swing(8, "8px 1.5px", { delay: 30 }),
}

function BackpackIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BackpackIcon }
