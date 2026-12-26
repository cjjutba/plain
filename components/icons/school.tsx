import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "flag", as: "line", d: "M8 4V1.5h2.75", stone: true },
  { part: "wings", as: "body", d: "M2.75 8h10.5c.78 0 1.25 .48 1.25 1.25v4c0 .78-.47 1.25-1.25 1.25h-10.5c-.77 0-1.25-.47-1.25-1.25v-4c0-.77 .48-1.25 1.25-1.25Z", low: true, joined: true },
  { part: "hall", as: "body", d: "M7.2 4.51C7.7 4.13 8.3 4.13 8.8 4.51L11.03 6.21C11.48 6.54 11.75 7.09 11.75 7.65L11.75 14.5C11.75 14.5 11.75 14.5 11.75 14.5L4.25 14.5C4.25 14.5 4.25 14.5 4.25 14.5L4.25 7.65C4.25 7.09 4.52 6.54 4.97 6.21Z", over: true },
  { part: "door", as: "line", d: "M6.75 14.25v-1.5a1.25 1.25 0 0 1 2.5 0v1.5M8 8h.1", cut: true },
]

/* The flag waves on the roof. */
const motion: IconMotion = {
  flag: stretch(0.7, "8px 2px"),
  wings: settle(0.3),
  hall: settle(0.3),
  door: settle(0.3),
}

function SchoolIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SchoolIcon }
