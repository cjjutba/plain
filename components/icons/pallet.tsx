import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "boxes", as: "body", d: "M3.05 5.75h3.9c.5 0 .8 .3 .8 .8v3.65c0 .5-.3 .8-.8 .8h-3.9c-.5 0-.8-.3-.8-.8v-3.65c0-.5 .3-.8 .8-.8Z", low: true },
  { part: "boxes", as: "body", d: "M9.05 5.75h3.9c.5 0 .8 .3 .8 .8v3.65c0 .5-.3 .8-.8 .8h-3.9c-.5 0-.8-.3-.8-.8v-3.65c0-.5 .3-.8 .8-.8Z", low: true },
  { part: "top", as: "body", d: "M6.05 1h3.9c.5 0 .8 .3 .8 .8v2.65c0 .5-.3 .8-.8 .8h-3.9c-.5 0-.8-.3-.8-.8v-2.65c0-.5 .3-.8 .8-.8Z", stone: true },
  { part: "pallet", as: "line", d: "M1.5 12.25h13M1.5 14.75h13M2.75 12.25v2.5M8 12.25v2.5M13.25 12.25v2.5" },
]

/* The boxes are stacked. */
const motion: IconMotion = {
  boxes: settle(0.2, { delay: 120 }),
  top: hop(0.8, "8px 5px"),
  pallet: settle(0.1),
}

function PalletIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PalletIcon }
