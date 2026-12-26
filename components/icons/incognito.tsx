import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hat", as: "body", d: "M4.6 6.5l.9-3.35c.2-.8.85-1.1 1.6-.85.6.2 1.2.2 1.8 0 .75-.25 1.4.05 1.6.85l.9 3.35Z", low: true, joined: true },
  { part: "brim", as: "line", d: "M1.5 6.75h13" },
  { part: "glasses", as: "body", d: "M6.9 11a2.15 2.15 0 1 1 -4.3 0a2.15 2.15 0 1 1 4.3 0Z", joined: true, stone: true },
  { part: "glasses", as: "body", d: "M13.4 11a2.15 2.15 0 1 1 -4.3 0a2.15 2.15 0 1 1 4.3 0Z", joined: true, stone: true },
  { part: "bridge", as: "line", d: "M6.9 10.6c.6-.5 1.6-.5 2.2 0" },
]

/* The hat is tipped. */
const motion: IconMotion = {
  hat: nudge(0, -0.9),
  brim: nudge(0, -0.9),
  glasses: settle(0.3),
  bridge: settle(0.3),
}

function IncognitoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { IncognitoIcon }
