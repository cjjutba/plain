import { Icon, settle, wave, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "building", as: "body", d: "M5 1.5h6c1.4 0 2.25 .86 2.25 2.25v9.75c0 .62-.38 1-1 1h-8.5c-.62 0-1-.38-1-1v-9.75c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "top", as: "line", d: "M5.75 4.5h.1M10.15 4.5h.1M8 4.5h.1", cut: true, stone: true },
  { part: "low", as: "line", d: "M5.75 7.25h.1M10.15 7.25h.1M8 7.25h.1", cut: true, stone: true },
  { part: "door", as: "line", d: "M6.25 14.25V11.5c0-.65.35-1 1-1h1.5c.65 0 1 .35 1 1v2.75", cut: true },
]

/* The lights go on. */
const motion: IconMotion = {
  building: settle(0.2),
  top: wave(0.45),
  low: wave(0.45, { delay: 140 }),
  door: settle(0.2),
}

function ApartmentIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ApartmentIcon }
