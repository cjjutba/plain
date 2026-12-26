import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "studs", as: "body", d: "M3.9 3h1.95c.56 0 .9 .34 .9 .9v1.85h-3.75v-1.85c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
  { part: "studs", as: "body", d: "M10.15 3h1.95c.56 0 .9 .34 .9 .9v1.85h-3.75v-1.85c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
  { part: "brick", as: "body", d: "M3 5.75h10c.93 0 1.5 .57 1.5 1.5v4.75c0 .93-.57 1.5-1.5 1.5h-10c-.93 0-1.5-.57-1.5-1.5v-4.75c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "shine", as: "line", d: "M4.25 8.25h3", cut: true },
]

/* It clicks into place. */
const motion: IconMotion = {
  studs: nudge(0, 0.8),
  brick: nudge(0, 0.8),
  shine: nudge(0, 0.8),
}

function ToyBrickIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ToyBrickIcon }
