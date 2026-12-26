import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M2.5 7.5h11v4c0 2-1 3-3 3h-5c-2 0-3-1-3-3Z", low: true, joined: true },
  { part: "ribbon", as: "line", d: "M8 7.5v7", cut: true, through: true },
  { part: "lid", as: "body", d: "M2.5 4.5h11c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-11c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", over: true },
  { part: "bow", as: "line", d: "M8 4.5C7.6 2.6 6.7 1.5 5.5 1.5c-.9 0-1.5.6-1.5 1.45C4 4 4.9 4.5 6.5 4.5M8 4.5c.4-1.9 1.3-3 2.5-3 .9 0 1.5.6 1.5 1.45C12 4 11.1 4.5 9.5 4.5", low: true, stone: true },
]

/* The lid pops off the box, tips and drops back on. */
const motion: IconMotion = {
  lid: tip(-9, "2.4px 7.4px"),
  bow: tip(-9, "2.4px 7.4px"),
  box: settle(0.5, { delay: 430 }),
  ribbon: settle(0.5, { delay: 430 }),
}

function GiftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GiftIcon }
