import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tower", as: "body", d: "M4.75 5h6.5v9.5h-6.5Z", low: true, joined: true },
  { part: "clock", as: "line", d: "M9.75 8.25a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", cut: true },
  { part: "hands", as: "line", d: "M8 7.5v.8l.5.3", cut: true },
  { part: "roof", as: "body", d: "M7.58 1.42C7.84 1.16 8.16 1.16 8.42 1.42L11.58 4.58C11.84 4.84 11.77 5 11.4 5L4.6 5C4.23 5 4.16 4.84 4.42 4.58Z", joined: true, stone: true },
  { part: "base", as: "line", d: "M3.25 14.5h9.5" },
]

/* It strikes the hour. */
const motion: IconMotion = {
  roof: settle(0.3),
  tower: settle(0.1),
  clock: beat("8px 8.25px"),
  hands: beat("8px 8.25px"),
  base: settle(0.1),
}

function ClockTowerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClockTowerIcon }
