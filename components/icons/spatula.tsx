import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "blade", as: "body", d: "M11.89 1.64l2.47 2.47c.66 .66 .66 1.46 0 2.12l-2.3 2.3c-.66 .66-1.46 .66-2.12 0l-2.47-2.47c-.66-.66-.66-1.46 0-2.12l2.3-2.3c.66-.66 1.46-.66 2.12 0Z", low: true, joined: true },
  { part: "slots", as: "line", d: "M10.83 3.62l-1.41 1.41M12.38 5.17l-1.41 1.41", cut: true },
  { part: "neck", as: "line", d: "M8.71 7.29l-2.12 2.12" },
  { part: "handle", as: "body", d: "M6.59 9.41l0 0c.44 .44 .44 .98 0 1.41l-2.3 2.3c-.44 .44-.98 .44-1.41 0l0 0c-.44-.44-.44-.98 0-1.41l2.3-2.3c.44-.44 .98-.44 1.41 0Z", joined: true, stone: true },
]

/* It flips a pancake. */
const motion: IconMotion = {
  blade: swing(-12, "3px 13px"),
  slots: swing(-12, "3px 13px"),
  neck: swing(-12, "3px 13px"),
  handle: swing(-12, "3px 13px"),
}

function SpatulaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SpatulaIcon }
