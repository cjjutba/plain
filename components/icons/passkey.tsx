import { Icon, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8.25 4.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", low: true },
  { part: "shoulders", as: "body", d: "M5.5 9.5c1 0 1.85.2 2.55.55V14.5H2.9c-.95 0-1.4-.55-1.4-1.65 0-2 1.6-3.35 4-3.35Z", low: true },
  { part: "bow", as: "body", d: "M14.25 6.75a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", joined: true, stone: true },
  { part: "mark", as: "line", d: "M12 9v5.25M12 12h1.5", stone: true },
]

/* The key turns. */
const motion: IconMotion = {
  head: settle(0.4),
  shoulders: settle(0.4),
  bow: twist(16, "12px 6.75px"),
  mark: twist(16, "12px 6.75px"),
}

function PasskeyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PasskeyIcon }
