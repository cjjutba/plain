import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rim", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "skin", as: "body", d: "M11.75 8a3.75 3.75 0 1 1 -7.5 0a3.75 3.75 0 1 1 7.5 0Z", cut: true, stone: true },
  { part: "jingles", as: "line", d: "M8 2.9h.1M12.4 5.4h.1M12.4 10.6h.1M8 13.1h.1M3.6 10.6h.1M3.6 5.4h.1", cut: true },
]

/* It is shaken. */
const motion: IconMotion = {
  rim: jiggle(8),
  skin: settle(0.4),
  jingles: jiggle(14),
}

function TambourineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TambourineIcon }
