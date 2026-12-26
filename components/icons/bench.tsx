import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M2.7 3.25h10.6c.74 0 1.2 .46 1.2 1.2v1.1c0 .74-.46 1.2-1.2 1.2h-10.6c-.74 0-1.2-.46-1.2-1.2v-1.1c0-.74 .46-1.2 1.2-1.2Z", low: true, joined: true },
  { part: "seat", as: "body", d: "M2.5 8.75h11c.62 0 1 .38 1 1v0c0 .62-.38 1-1 1h-11c-.62 0-1-.38-1-1v0c0-.62 .38-1 1-1Z", joined: true, stone: true },
  { part: "legs", as: "line", d: "M4 6.75v2M12 6.75v2M4 10.75v2.75M12 10.75v2.75" },
]

/* It takes the weight. */
const resting = settle(0.4)
const motion: IconMotion = {
  back: resting,
  seat: resting,
  legs: resting,
}

function BenchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BenchIcon }
