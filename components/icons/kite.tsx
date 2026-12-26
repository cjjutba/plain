import { Icon, drift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tail", as: "line", d: "M5.5 10.5c-1.5.5-1.25 2-2.25 2.5s-1.25.5-1.75 1.5", joined: true, stone: true },
  { part: "kite", as: "body", d: "M12.95 2.41C13.54 2.22 13.78 2.46 13.59 3.05L12.03 7.89C11.86 8.42 11.42 8.84 10.88 8.99L6.17 10.31C5.76 10.43 5.57 10.24 5.69 9.83L7.01 5.12C7.16 4.58 7.58 4.14 8.11 3.97Z", low: true, joined: true },
  { part: "cross", as: "line", d: "M13.4 2.6L6 10M7.5 4.5l4 4", cut: true },
]

/* It rides the wind. */
const motion: IconMotion = {
  kite: drift(0.9),
  cross: drift(0.9),
  tail: drift(0.9, { delay: 60 }),
}

function KiteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KiteIcon }
