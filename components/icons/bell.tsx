import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bell", as: "body", d: "M8.88 1.78c-2.67-.42-4.64 1.19-5.15 3.74c-.28 1.47-.87 2.29-1.6 3.09c-.98 1.06-.54 2.14 .84 2.36l8.69 1.38c1.38 .22 2.13-.67 1.53-1.99c-.45-.98-.76-1.94-.57-3.43c.31-2.58-1.07-4.73-3.74-5.15Z" },
  { part: "clapper", as: "dot", d: "M6.54 14.01a1.4 1.4 0 1 0 2.77 .44a1.4 1.4 0 1 0 -2.77-.44Z", stone: true },
]

/* The bell swings from its top and dies down. The clapper trails behind and swings wider. */
const motion: IconMotion = {
  bell: swing(13, "9px 1.8px"),
  clapper: swing(20, "9px 1.8px", { delay: 60 }),
}

function BellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BellIcon }
