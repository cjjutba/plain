import { Icon, pop, stretchY, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "strap", as: "line", d: "M5.5 4l.35-1.5c.15-.65.55-1 1.25-1h1.8c.7 0 1.1.35 1.25 1L10.5 4M5.5 12l.35 1.5c.15.65.55 1 1.25 1h1.8c.7 0 1.1-.35 1.25-1L10.5 12", low: true },
  { part: "face", as: "body", d: "M12.75 8a4.75 4.75 0 1 1 -9.5 0a4.75 4.75 0 1 1 9.5 0Z", joined: true },
  { part: "hands", as: "line", d: "M8 5.75V8l1.5 1", cut: true, stone: true },
]

/* The hand goes round once. */
const motion: IconMotion = {
  strap: stretchY(1.03),
  face: pop(0.975),
  hands: turn(360),
}

function WatchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WatchIcon }
