import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5 1.5h6c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "lines", as: "line", d: "M5.25 4.75h5.5M5.25 7.25h5.5", cut: true },
  { part: "sign", as: "line", d: "M5.25 11.4c.6-1.4 1.35-1.9 1.6-1.4.3.6-.6 1.6.1 1.75.6.1.9-1 1.5-1 .5 0 .4.75.95.75.45 0 .8-.2 1.35-.5", cut: true, stone: true },
]

/* It is signed at the bottom. */
const motion: IconMotion = {
  page: settle(0.3),
  lines: settle(0.3),
  sign: draw(),
}

function ContractIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ContractIcon }
