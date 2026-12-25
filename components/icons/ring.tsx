import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "band", as: "line", d: "M12.5 10a4.5 4.5 0 1 1 -9 0a4.5 4.5 0 1 1 9 0Z" },
  { part: "stone", as: "body", d: "M5.52 1.58C5.66 1.37 5.9 1.25 6.15 1.25L9.85 1.25C10.1 1.25 10.34 1.37 10.48 1.58L11.27 2.67C11.41 2.88 11.39 3.1 11.21 3.27L8.29 5.98C8.11 6.15 7.89 6.15 7.71 5.98L4.79 3.27C4.61 3.1 4.59 2.88 4.73 2.67Z", over: true, stone: true },
]

/* The stone sparkles. */
const motion: IconMotion = {
  band: settle(0.3),
  stone: pop(1.15, "8px 5.5px"),
}

function RingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RingIcon }
