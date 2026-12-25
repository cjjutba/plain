import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "corners", as: "line", d: "M1.5 4.75V4c0-1.65.85-2.5 2.5-2.5h.75M11.25 1.5H12c1.65 0 2.5.85 2.5 2.5v.75M14.5 11.25V12c0 1.65-.85 2.5-2.5 2.5h-.75M4.75 14.5H4c-1.65 0-2.5-.85-2.5-2.5v-.75" },
  { part: "print", as: "line", d: "M4.75 9.75V8a3.25 3.25 0 0 1 6.5 0v1.75" },
  { part: "mark", as: "line", d: "M8 7.75v3.75", stone: true },
]

/* It reads the finger. */
const motion: IconMotion = {
  corners: pop(0.92),
  print: pop(0.95),
  mark: draw(),
}

function FingerprintScanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FingerprintScanIcon }
