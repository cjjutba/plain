import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arch", as: "body", d: "M2.75 2.5h10.5c.85 0 1.25.4 1.25 1.25V13.5c0 .65-.35 1-1 1H10.75v-4.75a2.75 2.75 0 0 0-5.5 0v4.75H2.5c-.65 0-1-.35-1-1V3.75c0-.85.4-1.25 1.25-1.25Z", low: true },
  { part: "line", as: "line", d: "M4.25 5h7.5", cut: true, stone: true },
]

/* It stands firm. */
const motion: IconMotion = {
  arch: settle(0.5),
  line: settle(0.5),
}

function TriumphalArchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TriumphalArchIcon }
