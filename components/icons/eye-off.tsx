import { Icon, draw, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "eye", as: "body", d: "M8 3.5c2.75 0 4.85 1.3 6.2 3.3.55.8.55 1.6 0 2.4-1.35 2-3.45 3.3-6.2 3.3s-4.85-1.3-6.2-3.3c-.55-.8-.55-1.6 0-2.4C3.15 4.8 5.25 3.5 8 3.5Z", low: true },
  { part: "pupil", as: "body", d: "M10.4 8a2.4 2.4 0 1 1 -4.8 0a2.4 2.4 0 1 1 4.8 0Z", cut: true },
  { part: "slash", as: "line", d: "M2.5 1.5l11 13", over: true, stone: true },
]

/* The line is drawn across again, and the eye narrows behind it. */
const motion: IconMotion = {
  slash: draw(),
  eye: stretchY(0.75, "8px 8px", { delay: 100 }),
  pupil: stretchY(0.75, "8px 8px", { delay: 100 }),
}

function EyeOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EyeOffIcon }
