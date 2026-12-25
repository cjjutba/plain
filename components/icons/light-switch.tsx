import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plate", as: "body", d: "M5.5 1.5h5c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-5c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "switch", as: "body", d: "M7 4.75h2c.62 0 1 .38 1 1v4.5c0 .62-.38 1-1 1h-2c-.62 0-1-.38-1-1v-4.5c0-.62 .38-1 1-1Z", cut: true, lined: true },
  { part: "switch", as: "line", d: "M8 6.75v1", cut: true, stone: true },
]

/* It is switched. */
const motion: IconMotion = {
  plate: settle(0.2),
  switch: stretchY(0.8, "8px 11px"),
}

function LightSwitchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LightSwitchIcon }
