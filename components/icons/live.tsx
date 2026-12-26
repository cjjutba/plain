import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "near", as: "line", d: "M5.35 10.65a3.75 3.75 0 0 1 0-5.3M10.65 5.35a3.75 3.75 0 0 1 0 5.3" },
  { part: "far", as: "line", d: "M3.4 12.6a6.5 6.5 0 0 1 0-9.2M12.6 3.4a6.5 6.5 0 0 1 0 9.2" },
  { part: "mark", as: "body", d: "M9.25 8a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", stone: true },
]

/* The signal goes out. */
const motion: IconMotion = {
  mark: pop(0.72),
  near: pop(1.09, "8px 8px", { delay: 90 }),
  far: pop(1.05, "8px 8px", { delay: 180 }),
}

function LiveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LiveIcon }
