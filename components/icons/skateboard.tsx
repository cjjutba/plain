import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "line", d: "M1.5 5.75c.25 1.4 1 2 2.4 2h8.2c1.4 0 2.15-.6 2.4-2", joined: true },
  { part: "trucks", as: "line", d: "M4.75 8v1.25M11.25 8v1.25" },
  { part: "wheels", as: "body", d: "M6.25 10.75a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", joined: true, stone: true },
  { part: "wheels", as: "body", d: "M12.75 10.75a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", joined: true, stone: true },
]

/* It rolls off. */
const motion: IconMotion = {
  board: nudge(1.2, 0),
  trucks: nudge(1.2, 0),
  wheels: nudge(1.2, 0, { delay: 30 }),
}

function SkateboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SkateboardIcon }
