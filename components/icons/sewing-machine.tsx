import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "base", as: "body", d: "M2.5 11.25h11c.62 0 1 .38 1 1v.75c0 .62-.38 1-1 1h-11c-.62 0-1-.38-1-1v-.75c0-.62 .38-1 1-1Z", low: true },
  { part: "machine", as: "body", d: "M3 2.5h7.75c1.85 0 2.75.9 2.75 2.75v6H10V6.75H5.5c-.4 0-.55.15-.55.5v.25H2.75c-.85 0-1.25-.4-1.25-1.25V4c0-1 .5-1.5 1.5-1.5Z", low: true, joined: true },
  { part: "needle", as: "line", d: "M3.75 7.75v2.25", stone: true },
  { part: "dial", as: "line", d: "M11.75 5.1h.1", cut: true },
]

/* The needle goes up and down. */
const humming = settle(0.2)
const motion: IconMotion = {
  base: humming,
  machine: humming,
  needle: { to: { y: 0.7 }, curve: "beat", duration: 950 },
  dial: humming,
}

function SewingMachineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SewingMachineIcon }
