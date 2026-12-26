import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tent", as: "body", d: "M7.4 2.94C7.77 2.29 8.23 2.29 8.6 2.94L14.19 12.52C14.69 13.37 14.39 13.9 13.4 13.9L2.6 13.9C1.61 13.9 1.31 13.37 1.81 12.52Z", low: true, joined: true },
  { part: "door", as: "line", d: "M8 7.5l-3 6.1M8 7.5l3 6.1", cut: true, stone: true },
]

/* The door blows open and shut. */
const motion: IconMotion = {
  tent: settle(0.4),
  door: stretch(1.25, "8px 8px"),
}

function TentIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TentIcon }
