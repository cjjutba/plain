import { Icon, pop, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M3.84 2.62l4.37 1.09l-1.06 3.44c-.45 1.38-1.3 1.89-2.51 1.59S2.91 7.6 3.16 6.17Z", low: true },
  { part: "left", as: "line", d: "M4.63 8.75l-1.09 4.37M1.6 12.63l3.88 .97" },
  { part: "right", as: "body", d: "M7.8 3.71l4.37-1.09l.68 3.54c.25 1.43-.26 2.28-1.47 2.58S9.31 8.54 8.86 7.16Z", low: true, joined: true },
  { part: "right", as: "line", d: "M11.37 8.75l1.09 4.37M10.52 13.6l3.88-.97" },
  { part: "spark", as: "line", d: "M8 .75v1.1M5.4 1.4l.5.75M10.6 1.4l-.5.75", stone: true },
]

/* The two glasses draw back and clink. */
const motion: IconMotion = {
  left: twist(-7, "3px 14px"),
  right: twist(7, "13px 14px"),
  spark: pop(1.3, "8px 2px", { delay: 330 }),
}

function CheersIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CheersIcon }
