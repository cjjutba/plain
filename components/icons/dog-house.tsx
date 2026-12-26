import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M12.5 6.3v6.2c0 1.35-.65 2-2 2h-5c-1.35 0-2-.65-2-2V6.3", low: true, joined: true, fill: "M8 2.9L12.5 6.9V12.5C12.5 13.85 11.85 14.5 10.5 14.5H5.5C4.15 14.5 3.5 13.85 3.5 12.5V6.9Z" },
  { part: "roof", as: "line", d: "M1.5 8.25L7.25 2.6c.5-.45 1-.45 1.5 0L14.5 8.25" },
  { part: "door", as: "body", d: "M5.75 14.5v-3a2.25 2.25 0 0 1 4.5 0v3Z", cut: true, joined: true, stone: true },
]

/* Someone is home. */
const resting = settle(0.3)
const motion: IconMotion = {
  house: resting,
  roof: resting,
  door: [resting, stretchY(0.86, "8px 14.5px")],
}

function DogHouseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DogHouseIcon }
