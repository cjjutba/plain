import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M7.25 1.62C7.62 1.62 7.99 1.71 8.35 1.9L11.21 3.37C11.94 3.74 12.31 4.29 12.31 5.12L12.31 10.08C12.31 10.91 11.94 11.46 11.21 11.83L8.35 13.3C7.99 13.49 7.62 13.58 7.25 13.58C6.88 13.58 6.51 13.49 6.15 13.3L3.29 11.83C2.56 11.46 2.19 10.91 2.19 10.08L2.19 5.12C2.19 4.29 2.56 3.74 3.29 3.37L6.15 1.9C6.51 1.71 6.88 1.62 7.25 1.62Z", low: true, joined: true },
  { part: "box", as: "line", d: "M7.25 6.68l0 6.81", cut: true, through: true },
  { part: "box", as: "line", d: "M2.56 4.24L7.25 6.68l4.69-2.44", lined: true },
  { part: "box", as: "body", d: "M7.25 1.62C7.62 1.62 7.99 1.71 8.35 1.9L11.21 3.37C11.57 3.55 11.8 3.78 11.94 4.2L7.25 6.45L2.56 4.2C2.7 3.78 2.93 3.55 3.29 3.37L6.15 1.9C6.51 1.71 6.88 1.62 7.25 1.62Z", over: true, filled: true },
  { part: "mark", as: "body", d: "M14.5 11.75a2.6 2.6 0 1 1 -5.2 0a2.6 2.6 0 1 1 5.2 0Z", over: true, stone: true },
  { part: "hands", as: "line", d: "M11.9 10.6v1.2l.75.5", cut: true },
]

/* It is on its way. */
const motion: IconMotion = {
  box: settle(0.5),
  mark: settle(0.2),
  hands: turn(360, "11.9px 11.75px"),
}

function PackageClockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PackageClockIcon }
