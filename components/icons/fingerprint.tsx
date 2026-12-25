import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "outer", as: "line", d: "M2.6 10.4c.25-.8.4-1.6.4-2.4a5 5 0 0 1 8.1-3.9M12.6 6.2c.7 2.5.5 5-.3 7.3" },
  { part: "middle", as: "line", d: "M4.3 13c.75-1.5 1.2-3.2 1.2-5a2.5 2.5 0 0 1 5 0c0 2.2-.35 4.3-1.1 6.25" },
  { part: "core", as: "line", d: "M8 8c0 2.2-.45 4.3-1.4 6.25", stone: true },
]

/* The ridges pulse, and the one in the middle is drawn again. */
const motion: IconMotion = {
  outer: pop(1.06),
  middle: pop(0.94),
  core: draw(),
}

function FingerprintIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FingerprintIcon }
