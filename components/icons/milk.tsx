import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M4.85 1.5h6.3c.37 0 .6 .23 .6 .6v.8c0 .37-.23 .6-.6 .6h-6.3c-.37 0-.6-.23-.6-.6v-.8c0-.37 .23-.6 .6-.6Z" },
  { part: "carton", as: "body", d: "M5 3.5h6l2.5 3.25V12c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5V6.75Z", low: true, joined: true },
  { part: "fold", as: "line", d: "M2.75 6.75h10.5", cut: true },
  { part: "wave", as: "line", d: "M5.25 10.5c.95-.75 1.8-.75 2.75 0s1.8.75 2.75 0", cut: true, stone: true },
]

/* It gives as it is put down. */
const motion: IconMotion = {
  top: settle(0.8),
  carton: settle(0.5),
  fold: settle(0.5),
  wave: nudge(0.8, 0),
}

function MilkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MilkIcon }
