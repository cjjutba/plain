import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "boot", as: "body", d: "M4 1.5h4c.6 0 .9.3.9.9v2.85c0 1 .6 1.6 1.6 1.75l1.5.25c1.25.2 2 1 2 2.25v1.25H3.1V2.4c0-.6.3-.9.9-.9Z", low: true, joined: true },
  { part: "laces", as: "line", d: "M6.75 4h2M6.75 6.25h2.4", cut: true },
  { part: "wheels", as: "body", d: "M6.6 12.9a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", joined: true, stone: true },
  { part: "wheels", as: "body", d: "M13.35 12.9a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", joined: true, stone: true },
]

/* It rolls along. */
const motion: IconMotion = {
  boot: nudge(1, 0),
  laces: nudge(1, 0),
  wheels: nudge(1, 0),
}

function RollerSkateIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RollerSkateIcon }
