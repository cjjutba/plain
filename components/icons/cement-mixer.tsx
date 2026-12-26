import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M9.5 10.75v2M4.5 14.5l1.25-4.75M12.75 9l1 5.5M3 14.5h11.5", joined: true, stone: true },
  { part: "drum", as: "body", d: "M2.48 4.69C2.34 4.42 2.41 4.15 2.68 4L6.48 1.8C6.8 1.61 7.2 1.6 7.54 1.76L10.8 3.37C11.92 3.91 12.67 4.99 12.8 6.21L12.8 6.29C12.93 7.51 12.38 8.69 11.37 9.41L11.13 9.59C10.12 10.31 8.79 10.49 7.62 10.06L5.69 9.35C5.11 9.13 4.57 8.66 4.28 8.12Z", low: true, joined: true },
  { part: "stripes", as: "line", d: "M6.75 2.1l2.75 8M3.6 6.6l6-3.4", cut: true },
]

/* The drum turns. */
const motion: IconMotion = {
  drum: jiggle(4, "8px 7px"),
  stripes: jiggle(8, "8px 7px"),
  frame: settle(0.1),
}

function CementMixerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CementMixerIcon }
