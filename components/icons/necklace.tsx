import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "chain", as: "line", d: "M2.5 1.5C2.5 6 4.75 9 8 9s5.5-3 5.5-7.5" },
  { part: "pendant", as: "body", d: "M8 9C9.1 10 9.9 11.1 9.9 12.35C9.9 13.6 9.1 14.5 8 14.5C6.9 14.5 6.1 13.6 6.1 12.35C6.1 11.1 6.9 10 8 9Z", joined: true, stone: true },
]

/* The pendant swings. */
const motion: IconMotion = {
  chain: settle(0.3),
  pendant: swing(16, "8px 9px"),
}

function NecklaceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NecklaceIcon }
