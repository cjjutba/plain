import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "grip", as: "line", d: "M11.46 1.52l3.02 3.02M12.8 3.2l-5.37 5.37" },
  { part: "blade", as: "body", d: "M5.58 6.72l3.69 3.69c.24 .24 .24 .44 0 .67l-1.51 1.51c-1.48 1.48-3.36 1.34-5.04 .67c-.67-1.68-.81-3.56 .67-5.04l1.51-1.51c.24-.24 .44-.24 .67 0Z", joined: true, stone: true },
]

/* It digs in. */
const motion: IconMotion = {
  grip: nudge(-1.1, 1.1),
  blade: nudge(-1.1, 1.1),
}

function ShovelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShovelIcon }
