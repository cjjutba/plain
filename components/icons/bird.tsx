import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bird", as: "body", d: "M1.75 13.5c-.45 0-.6-.45-.3-.75 2.3-2 3.3-3.4 3.3-6.25C4.75 3.8 6.6 2 9 2c1.85 0 3.2.95 3.8 2.5l1.55.95c.45.3.45.7 0 .95L13 7.15v.6c0 3.6-2.5 5.75-6.25 5.75Z", low: true },
  { part: "wing", as: "line", d: "M7.25 7.25c0 2 .95 3.1 3 3.25", cut: true, stone: true },
  { part: "eye", as: "line", d: "M10 4.9h.1", cut: true },
]

/* It flaps its wing. */
const motion: IconMotion = {
  bird: swing(-5, "8px 13px"),
  wing: swing(-20, "9.5px 8.5px"),
  eye: swing(-5, "8px 13px"),
}

function BirdIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BirdIcon }
