import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "walls", as: "body", d: "M2.9 14C2.34 14 2 13.66 2 13.1L2 2.6C2 2.23 2.23 2 2.6 2L4.25 2C4.56 2 4.75 2.19 4.75 2.5L4.75 3.6C4.75 3.85 4.9 4 5.15 4L6.2 4C6.45 4 6.6 3.85 6.6 3.6L6.6 2.5C6.6 2.19 6.79 2 7.1 2L8.9 2C9.21 2 9.4 2.19 9.4 2.5L9.4 3.6C9.4 3.85 9.55 4 9.8 4L10.85 4C11.1 4 11.25 3.85 11.25 3.6L11.25 2.5C11.25 2.19 11.44 2 11.75 2L13.4 2C13.77 2 14 2.23 14 2.6L14 13.1C14 13.66 13.66 14 13.1 14Z", low: true, joined: true },
  { part: "line", as: "line", d: "M2.25 7h11.5", cut: true },
  { part: "gate", as: "line", d: "M6 13.75v-2a2 2 0 0 1 4 0v2", cut: true, stone: true },
]

/* The gate comes up. */
const motion: IconMotion = {
  walls: settle(0.2),
  line: settle(0.2),
  gate: [settle(0.2), stretchY(0.78, "8px 14px")],
}

function CastleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CastleIcon }
