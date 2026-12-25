import { Icon, pop, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M4.25 3.1h2.7c1.8 0 3 1.2 3 3v2.7c0 2.58-1.52 4.1-4.1 4.1h-.5c-2.58 0-4.1-1.52-4.1-4.1v-2.7c0-1.8 1.2-3 3-3Z" },
  { part: "lens", as: "dot", d: "M11.9 7.1l1.8-1.5c.65-.5 1.25-.25 1.25.55v3.7c0 .8-.6 1.05-1.25.55l-1.8-1.5c-.7-.55-.7-1.25 0-1.8Z", stone: true },
  { part: "rec", as: "dot", d: "M3.65 6.5a1.05 1.05 0 1 0 2.1 0a1.05 1.05 0 1 0 -2.1 0Z", cut: true },
]

/* The lens slides out to focus as the body gives, and both spring back. */
const motion: IconMotion = {
  lens: shift(0.9, 0),
  body: shift(-0.5, 0),
  rec: pop(0.3, "4.7px 6.5px"),
}

function VideoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VideoIcon }
