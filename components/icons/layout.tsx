import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M3.75 1.9h8.5c1.2 0 2 .8 2 2v.4c0 1.26-.74 2-2 2h-8.5c-1.26 0-2-.74-2-2v-.4c0-1.2 .8-2 2-2Z", stone: true },
  { part: "left", as: "body", d: "M3.75 8.4h2.4c1.2 0 2 .8 2 2v1.3c0 1.51-.89 2.4-2.4 2.4h-1.6c-1.51 0-2.4-.89-2.4-2.4v-1.3c0-1.2 .8-2 2-2Z" },
  { part: "right", as: "body", d: "M12.05 8.4h.45c1.05 0 1.75 .7 1.75 1.75v2.2c0 1.1-.65 1.75-1.75 1.75h-.45c-1.1 0-1.75-.65-1.75-1.75v-2.2c0-1.05 .7-1.75 1.75-1.75Z" },
]

/* The parts of the page come apart and spring back into place, one after the other. */
const motion: IconMotion = {
  top: shift(0, -0.8),
  left: shift(-0.7, 0.6, { delay: 50 }),
  right: shift(0.7, 0.6, { delay: 100 }),
}

function LayoutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LayoutIcon }
