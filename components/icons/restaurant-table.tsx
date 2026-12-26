import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "table", as: "body", d: "M4.4 5.75h7.2c.56 0 .9 .34 .9 .9v.2c0 .56-.34 .9-.9 .9h-7.2c-.56 0-.9-.34-.9-.9v-.2c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
  { part: "leg", as: "line", d: "M8 7.75v5.75M6 13.5h4" },
  { part: "chairs", as: "line", d: "M1.5 4v9.5M1.5 9.5h2.25v4M14.5 4v9.5M14.5 9.5h-2.25v4" },
]

/* The chairs are pulled up. */
const motion: IconMotion = {
  table: settle(0.3),
  leg: settle(0.1),
  chairs: stretch(0.93),
}

function RestaurantTableIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RestaurantTableIcon }
