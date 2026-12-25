import { Icon, blink, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "corners", as: "line", d: "M2.5 5.5V5c0-1.65.85-2.5 2.5-2.5h.5M10.5 2.5h.5c1.65 0 2.5.85 2.5 2.5v.5M13.5 10.5v.5c0 1.65-.85 2.5-2.5 2.5h-.5M5.5 13.5H5c-1.65 0-2.5-.85-2.5-2.5v-.5" },
  { part: "eyes", as: "line", d: "M6 6.25v1M10 6.25v1" },
  { part: "mouth", as: "line", d: "M5.9 9.6c.6.75 1.3 1.1 2.1 1.1s1.5-.35 2.1-1.1", stone: true },
]

/* The corners close in on the face, and it smiles. */
const motion: IconMotion = {
  corners: pop(0.9),
  eyes: blink("8px 6.75px"),
  mouth: stretch(1.25, "8px 10px", { delay: 80 }),
}

function ScanFaceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScanFaceIcon }
