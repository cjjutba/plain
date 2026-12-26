import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "line", d: "M8 2V1" },
  { part: "glass", as: "body", d: "M3.76 6.01C3.91 5.54 4.3 5.25 4.8 5.25L11.2 5.25C11.7 5.25 12.09 5.54 12.24 6.01L12.76 7.74C12.91 8.21 12.85 8.76 12.6 9.19L11.4 11.31C11.15 11.74 10.7 12 10.2 12L5.8 12C5.3 12 4.85 11.74 4.6 11.31L3.4 9.19C3.15 8.76 3.09 8.21 3.24 7.74Z", low: true, joined: true },
  { part: "flame", as: "body", d: "M8 6.9C8.9 7.75 9.25 8.4 9.25 9C9.25 9.8 8.75 10.25 8 10.25C7.25 10.25 6.75 9.8 6.75 9C6.75 8.4 7.1 7.75 8 6.9Z", cut: true },
  { part: "dome", as: "body", d: "M8 2C9.75 2.6 11 3.75 11 5.25L8 5.25L5 5.25C5 3.75 6.25 2.6 8 2Z", joined: true, stone: true },
  { part: "base", as: "line", d: "M5.25 14.25h5.5M8 12v2.25" },
]

/* It swings and glows. */
const motion: IconMotion = {
  ring: swing(7, "8px 1px"),
  dome: swing(7, "8px 1px"),
  glass: swing(7, "8px 1px"),
  flame: swing(7, "8px 1px"),
  base: swing(7, "8px 1px"),
}

function RamadanLanternIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RamadanLanternIcon }
