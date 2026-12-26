import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bonds", as: "line", d: "M5.8 5.8L4.65 9.65M9.25 5.75L11.25 9" },
  { part: "one", as: "body", d: "M10 4a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", joined: true, stone: true },
  { part: "two", as: "body", d: "M6 11.5a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", low: true, joined: true },
  { part: "three", as: "body", d: "M14.25 10.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", low: true, joined: true },
]

/* One after the other, the atoms swell on their bonds. */
const motion: IconMotion = {
  one: pop(1.1, "7.5px 6px"),
  two: pop(1.14, "4.65px 9.65px", { delay: 110 }),
  three: pop(1.14, "11.25px 9px", { delay: 180 }),
}

function MoleculeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoleculeIcon }
