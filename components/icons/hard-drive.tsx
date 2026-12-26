import { Icon, pop, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M4.9 2.5h6.2c.9 0 1.5.4 1.85 1.25L14.3 8.5h-12.6l1.35-4.75C3.4 2.9 4 2.5 4.9 2.5Z", low: true },
  { part: "drive", as: "body", d: "M3.75 7.5h8.5c1.4 0 2.25 .86 2.25 2.25v1.25c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-1.25c0-1.39 .86-2.25 2.25-2.25Z", over: true },
  { part: "line", as: "line", d: "M4.5 10.5h3", cut: true },
  { part: "light", as: "dot", d: "M12.3 10.5a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", cut: true, stone: true },
]

/* The light blinks as it reads. */
const motion: IconMotion = {
  top: settle(0.2),
  drive: settle(0.2),
  line: stretch(0.6, "4.5px 10.5px"),
  light: pop(0.4, "11.5px 10.5px", { delay: 60 }),
}

function HardDriveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HardDriveIcon }
