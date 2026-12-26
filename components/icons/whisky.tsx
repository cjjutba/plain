import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M2.5 2.5h11l-.8 9.4c-.15 1.4-.85 2.1-2.2 2.1h-5c-1.35 0-2.05-.7-2.2-2.1Z", low: true, joined: true },
  { part: "level", as: "line", d: "M2.9 6.25h10.2", cut: true },
  { part: "ice", as: "body", d: "M7.08 7.77l1.84 .46c.49 .12 .7 .48 .58 .97l-.46 1.84c-.12 .49-.48 .7-.97 .58l-1.84-.46c-.49-.12-.7-.48-.58-.97l.46-1.84c.12-.49 .48-.7 .97-.58Z", cut: true, stone: true },
]

/* The ice clinks in the glass. */
const tipping = swing(4, "8px 13px")
const motion: IconMotion = {
  glass: tipping,
  level: tipping,
  ice: [tipping, swing(16, "8px 9.75px")],
}

function WhiskyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WhiskyIcon }
