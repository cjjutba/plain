import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plane", as: "body", d: "M2.3 4.08c.06-.65 .61-.89 1.18-.59c.44 .22 .67 .59 .75 1.11l.22 1.41l2.91 .89L7.25 2.9c-.01-.64 .5-.9 1.1-.64c.44 .22 .72 .51 .83 .98L10.65 7.91l1.69 .53c.84 .23 1.24 .89 1.06 1.53s-.82 .93-1.65 .7L3.64 8.21c-1.03-.3-1.5-.93-1.44-1.94Z" },
  { part: "ground", as: "line", d: "M1.5 14h13", stone: true },
]

/* The plane comes down to the runway. */
const motion: IconMotion = {
  plane: nudge(-1.1, -0.9),
  ground: stretch(0.7, "8px 14px"),
}

function PlaneLandingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlaneLandingIcon }
