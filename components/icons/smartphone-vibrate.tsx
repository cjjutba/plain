import { Icon, jiggle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M6.85 1.5h2.3c1.3 0 2.1 .8 2.1 2.1v8.8c0 1.3-.8 2.1-2.1 2.1h-2.3c-1.3 0-2.1-.8-2.1-2.1v-8.8c0-1.3 .8-2.1 2.1-2.1Z", low: true },
  { part: "bar", as: "line", d: "M7.4 11.9h1.2", cut: true },
  { part: "waves", as: "line", d: "M1.75 6v4M14.25 6v4", stone: true },
]

/* The phone buzzes. */
const motion: IconMotion = {
  phone: jiggle(5),
  bar: jiggle(5),
  waves: stretch(1.1),
}

function SmartphoneVibrateIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SmartphoneVibrateIcon }
