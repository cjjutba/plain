import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "button", as: "line", d: "M8 2.5V5M6.5 2.5h3", stone: true },
  { part: "dome", as: "body", d: "M8 5c3.5 0 5.75 2.2 6 5.6.05.6-.25.9-.85.9H2.85c-.6 0-.9-.3-.85-.9C2.25 7.2 4.5 5 8 5Z", joined: true },
  { part: "base", as: "line", d: "M1.5 13.75h13", low: true },
]

/* The button is pressed and springs up, and the dome gives. */
const giving = settle(0.35, { delay: 80 })
const motion: IconMotion = {
  button: [giving, stretchY(0.6, "8px 5px")],
  dome: giving,
}

function ServiceBellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ServiceBellIcon }
