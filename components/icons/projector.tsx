import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M3.25 6.5h9.5c1.09 0 1.75 .67 1.75 1.75v2.5c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-2.5c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M12 9.5a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", cut: true, stone: true },
  { part: "button", as: "line", d: "M4.25 9.5h1.5", cut: true },
  { part: "feet", as: "line", d: "M4 12.5v1.25M12 12.5v1.25" },
  { part: "light", as: "line", d: "M10.25 4.75V2.5M7 4.75L5.75 3M13.5 4.75L14.5 3" },
]

/* The light beams out. */
const motion: IconMotion = {
  body: settle(0.2),
  mark: pop(0.82, "10.25px 9.5px"),
  button: settle(0.2),
  feet: settle(0.1),
  light: nudge(0, -0.6, { delay: 60 }),
}

function ProjectorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ProjectorIcon }
