import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "waffle", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true, joined: true },
  { part: "grid", as: "line", d: "M5.4 2.5v11M10.6 2.5v11M2.5 5.4h11M2.5 10.6h11", cut: true },
  { part: "butter", as: "body", d: "M7.2 6.6h1.6c.37 0 .6 .23 .6 .6v1.6c0 .37-.23 .6-.6 .6h-1.6c-.37 0-.6-.23-.6-.6v-1.6c0-.37 .23-.6 .6-.6Z", cut: true, stone: true },
]

/* The butter melts. */
const motion: IconMotion = {
  waffle: settle(0.3),
  grid: settle(0.3),
  butter: settle(0.6, { delay: 60 }),
}

function WaffleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WaffleIcon }
