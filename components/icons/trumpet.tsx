import { Icon, nudge, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M6.25 6.75h1c1.4 0 2.25 .86 2.25 2.25v.5c0 1.4-.85 2.25-2.25 2.25h-1c-1.39 0-2.25-.85-2.25-2.25v-.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "tube", as: "line", d: "M1.5 6.75h8", joined: true },
  { part: "bell", as: "body", d: "M9.5 6.75c2.1 0 3.6-.9 5-2.75v7c-1.4-1.85-2.9-2.75-5-2.75Z", joined: true, stone: true },
  { part: "valves", as: "line", d: "M5.25 4.25v2.5M7 4.25v2.5M8.75 4.25v2.5" },
]

/* It plays a note. */
const motion: IconMotion = {
  tube: settle(0.2),
  bell: stretch(1.1, "9.5px 7.5px"),
  body: settle(0.2),
  valves: nudge(0, 0.7),
}

function TrumpetIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrumpetIcon }
