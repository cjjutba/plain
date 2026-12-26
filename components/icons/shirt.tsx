import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shirt", as: "body", d: "M5.5 1.75c.4 1.2 1.3 1.9 2.5 1.9s2.1-.7 2.5-1.9c.8.1 1.4.4 1.95.9l1.6 1.5c.55.55.6 1.2.1 1.8l-.75.9c-.4.45-.9.55-1.4.3V12c0 1.65-.85 2.5-2.5 2.5h-3C4.85 14.5 4 13.65 4 12V7.15c-.5.25-1 .15-1.4-.3l-.75-.9c-.5-.6-.45-1.25.1-1.8l1.6-1.5c.55-.5 1.15-.8 1.95-.9Z", low: true },
  { part: "print", as: "line", d: "M6.5 8.5h3", cut: true, stone: true },
]

/* The print is lifted off and stamped on the front again, and the shirt gives. */
const motion: IconMotion = {
  print: pop(1.5, "8px 8.4px"),
  shirt: settle(0.5, { delay: 210 }),
}

function ShirtIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShirtIcon }
