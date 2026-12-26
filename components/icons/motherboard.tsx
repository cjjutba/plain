import { Icon, beat, settle, wave, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M4.25 1.5h7.5c1.71 0 2.75 1.05 2.75 2.75v7.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-7.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "chip", as: "line", d: "M5 4h2.75c.62 0 1 .38 1 1v2.75c0 .62-.38 1-1 1h-2.75c-.62 0-1-.38-1-1v-2.75c0-.62 .38-1 1-1Z", cut: true, stone: true },
  { part: "slots", as: "line", d: "M11.75 4v4.75M4 11.75h1.25M7.5 11.75h4.25", cut: true },
]

/* The board wakes up. */
const motion: IconMotion = {
  board: settle(0.2),
  chip: beat("6.4px 6.4px"),
  slots: wave(0.5, { delay: 200 }),
}

function MotherboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MotherboardIcon }
