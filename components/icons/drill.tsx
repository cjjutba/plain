import { Icon, jiggle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M5.75 2h5.25c1.09 0 1.75 .67 1.75 1.75v1.25c0 1.09-.66 1.75-1.75 1.75h-5.25c-1.08 0-1.75-.66-1.75-1.75v-1.25c0-1.08 .67-1.75 1.75-1.75Z", low: true },
  { part: "vents", as: "line", d: "M9.75 4.4h1", cut: true },
  { part: "bit", as: "line", d: "M.9 4.4h.75" },
  { part: "chuck", as: "body", d: "M2.5 3.1h.9c.37 0 .6 .23 .6 .6v1.4c0 .37-.23 .6-.6 .6h-.9c-.37 0-.6-.23-.6-.6v-1.4c0-.37 .23-.6 .6-.6Z", joined: true, stone: true },
  { part: "grip", as: "body", d: "M8.25 6.75h3.9l.6 5H9.2Z", low: true, joined: true },
  { part: "battery", as: "body", d: "M8.55 11.75h4.9c.5 0 .8 .3 .8 .8v.9c0 .5-.3 .8-.8 .8h-4.9c-.5 0-.8-.3-.8-.8v-.9c0-.5 .3-.8 .8-.8Z", joined: true, stone: true },
]

/* It buzzes into the wall. */
const buzzing = jiggle(3, "11px 13px")
const motion: IconMotion = {
  body: buzzing,
  vents: buzzing,
  bit: [buzzing, stretch(1.3, "1.9px 4.4px")],
  chuck: buzzing,
  grip: buzzing,
  battery: buzzing,
}

function DrillIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DrillIcon }
