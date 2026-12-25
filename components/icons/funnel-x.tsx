import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "funnel", as: "body", d: "M2.56 2.78l9.69 0c1.09 0 1.62 1.09 .95 1.95L9.68 8.95c-.28 .38-.43 .71-.43 1.14l0 2c0 .48-.24 .81-.62 1.05l-1.42 .81c-.71 .38-1.42 0-1.42-.81l0-3.04c0-.43-.14-.76-.43-1.14L1.61 4.72c-.66-.85-.14-1.95 .95-1.95Z", low: true },
  { part: "mark", as: "line", d: "M10.6 10.35l3.3 3.3M13.9 10.35l-3.3 3.3", stone: true },
]

/* The filter is gone. */
const motion: IconMotion = {
  funnel: settle(0.4),
  mark: pop(0.6, "12.25px 12px"),
}

function FunnelXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FunnelXIcon }
