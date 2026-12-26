import { Icon, beat, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pins", as: "line", d: "M5.75 1.5v2M10.25 1.5v2M5.75 12.5v2M10.25 12.5v2M1.5 5.75h2M1.5 10.25h2M12.5 5.75h2M12.5 10.25h2", low: true },
  { part: "chip", as: "body", d: "M5.75 3.5h4.5c1.4 0 2.25 .86 2.25 2.25v4.5c0 1.4-.85 2.25-2.25 2.25h-4.5c-1.39 0-2.25-.85-2.25-2.25v-4.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "core", as: "body", d: "M7.15 6.25h1.7c.56 0 .9 .34 .9 .9v1.7c0 .56-.34 .9-.9 .9h-1.7c-.56 0-.9-.34-.9-.9v-1.7c0-.56 .34-.9 .9-.9Z", cut: true, stone: true },
]

/* The chip hums and its pins spark. */
const motion: IconMotion = {
  pins: pop(1.03),
  chip: pop(0.975),
  core: beat(),
}

function CpuIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CpuIcon }
