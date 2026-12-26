import { Icon, drift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "core", as: "body", d: "M7.2 5.75h1.6c.74 0 1.2 .46 1.2 1.2v2.1c0 .74-.46 1.2-1.2 1.2h-1.6c-.74 0-1.2-.46-1.2-1.2v-2.1c0-.74 .46-1.2 1.2-1.2Z", joined: true, stone: true },
  { part: "arms", as: "line", d: "M4.5 8H6M10 8h1.5M8 5.75v-3M8 10.25v3M6.5 2.75h3M6.5 13.25h3" },
  { part: "left", as: "body", d: "M2.4 3.75h1.2c.56 0 .9 .34 .9 .9v6.7c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-6.7c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
  { part: "right", as: "body", d: "M12.4 3.75h1.2c.56 0 .9 .34 .9 .9v6.7c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-6.7c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
  { part: "lines", as: "line", d: "M1.75 8h2.5M11.75 8h2.5", cut: true, joined: true },
]

/* It drifts by. */
const motion: IconMotion = {
  core: drift(0.6),
  arms: drift(0.6),
  left: drift(0.6),
  right: drift(0.6),
  lines: drift(0.6),
}

function SpaceStationIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SpaceStationIcon }
