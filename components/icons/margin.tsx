import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "corners", as: "line", d: "M1.5 4.75V4c0-1.65.85-2.5 2.5-2.5h.75M11.25 1.5H12c1.65 0 2.5.85 2.5 2.5v.75M14.5 11.25V12c0 1.65-.85 2.5-2.5 2.5h-.75M4.75 14.5H4c-1.65 0-2.5-.85-2.5-2.5v-.75M7.25 1.5h1.5M7.25 14.5h1.5M1.5 7.25v1.5M14.5 7.25v1.5" },
  { part: "mark", as: "body", d: "M6.4 5h3.2c.87 0 1.4 .53 1.4 1.4v3.2c0 .87-.53 1.4-1.4 1.4h-3.2c-.87 0-1.4-.53-1.4-1.4v-3.2c0-.87 .53-1.4 1.4-1.4Z", stone: true },
]

/* The space around grows. */
const motion: IconMotion = {
  corners: pop(1.06),
  mark: settle(0.3),
}

function MarginIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MarginIcon }
