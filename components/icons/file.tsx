import { Icon, settle, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5.25 1.75h3c.8 0 1.45.27 2 .8l2.2 2.2c.53.55.8 1.2.8 2v2.6c0 3.2-1.7 4.9-4.9 4.9h-.7c-3.2 0-4.9-1.7-4.9-4.9v-5.1c0-1.55 1-2.5 2.5-2.5Z" },
  { part: "fold", as: "line", d: "M8.6 2.2v1.7c0 1.55.85 2.4 2.4 2.4h1.8", cut: true, stone: true },
]

/* The corner flicks up and springs back. */
const motion: IconMotion = {
  fold: shift(-0.7, 0.7),
  page: settle(0.3, { delay: 160 }),
}

function FileIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileIcon }
