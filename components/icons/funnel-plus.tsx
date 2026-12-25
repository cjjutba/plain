import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "funnel", as: "body", d: "M2.56 2.78l9.69 0c1.09 0 1.62 1.09 .95 1.95L9.68 8.95c-.28 .38-.43 .71-.43 1.14l0 2c0 .48-.24 .81-.62 1.05l-1.42 .81c-.71 .38-1.42 0-1.42-.81l0-3.04c0-.43-.14-.76-.43-1.14L1.61 4.72c-.66-.85-.14-1.95 .95-1.95Z", low: true },
  { part: "mark", as: "line", d: "M12.4 10v4M10.4 12h4", stone: true },
]

/* One more filter. */
const motion: IconMotion = {
  funnel: settle(0.4),
  mark: turn(90, "12.4px 12px"),
}

function FunnelPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FunnelPlusIcon }
