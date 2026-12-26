import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pad", as: "body", d: "M2.8 4.5h10.4c.81 0 1.3 .49 1.3 1.3v.15c0 .81-.49 1.3-1.3 1.3h-10.4c-.81 0-1.3-.49-1.3-1.3v-.15c0-.81 .49-1.3 1.3-1.3Z", low: true, joined: true },
  { part: "legs", as: "line", d: "M4 7.25l7 4.75M12 7.25L5 12" },
  { part: "wheels", as: "body", d: "M5.35 12.9a1.35 1.35 0 1 1 -2.7 0a1.35 1.35 0 1 1 2.7 0Z", joined: true, stone: true },
  { part: "wheels", as: "body", d: "M13.35 12.9a1.35 1.35 0 1 1 -2.7 0a1.35 1.35 0 1 1 2.7 0Z", joined: true, stone: true },
]

/* It rolls in. */
const motion: IconMotion = {
  pad: nudge(0.9, 0),
  legs: nudge(0.9, 0),
  wheels: nudge(0.9, 0, { delay: 40 }),
}

function StretcherIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StretcherIcon }
