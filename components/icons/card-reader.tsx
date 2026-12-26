import { Icon, pop, settle, wave, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "reader", as: "body", d: "M5.5 1.5h5c1.24 0 2 .76 2 2v9c0 1.24-.76 2-2 2h-5c-1.24 0-2-.76-2-2v-9c0-1.24 .76-2 2-2Z", low: true },
  { part: "screen", as: "body", d: "M6.25 3.5h3.5c.47 0 .75 .29 .75 .75v1.75c0 .47-.29 .75-.75 .75h-3.5c-.46 0-.75-.29-.75-.75v-1.75c0-.46 .29-.75 .75-.75Z", cut: true, stone: true },
  { part: "top", as: "line", d: "M5.9 9h.1M8 9h.1M10.1 9h.1", cut: true },
  { part: "low", as: "line", d: "M5.9 11.75h.1M8 11.75h.1M10.1 11.75h.1", cut: true },
]

/* It takes the payment. */
const motion: IconMotion = {
  reader: settle(0.2),
  screen: pop(1.1, "8px 5px"),
  top: wave(0.35, { delay: 60 }),
  low: wave(0.35, { delay: 170 }),
}

function CardReaderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CardReaderIcon }
