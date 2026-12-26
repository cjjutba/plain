import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mantel", as: "body", d: "M2.4 1.75h11.2c.56 0 .9 .34 .9 .9v.95c0 .56-.34 .9-.9 .9h-11.2c-.56 0-.9-.34-.9-.9v-.95c0-.56 .34-.9 .9-.9Z", low: true },
  { part: "sides", as: "body", d: "M2.75 4.5h10.5v10h-10.5Z", low: true, joined: true },
  { part: "opening", as: "line", d: "M4.75 14.25V9.5c0-1.7.95-2.5 2.6-2.5h1.3c1.65 0 2.6.8 2.6 2.5v4.75", cut: true },
  { part: "fire", as: "body", d: "M8 9.25C9.3 10.4 9.75 11.4 9.75 12.4C9.75 13.5 9 14.25 8 14.25C7 14.25 6.25 13.5 6.25 12.4C6.25 11.4 6.7 10.4 8 9.25Z", cut: true, joined: true, stone: true },
]

/* The fire flickers. */
const motion: IconMotion = {
  mantel: settle(0.2),
  sides: settle(0.2),
  opening: settle(0.2),
  fire: stretchY(1.14, "8px 14.25px"),
}

function FireplaceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FireplaceIcon }
