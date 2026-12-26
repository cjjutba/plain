import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M4.25 4.5V3.25c0-.85.4-1.25 1.25-1.25h5c.85 0 1.25.4 1.25 1.25V4.5" },
  { part: "box", as: "body", d: "M3 4.5h10c1.09 0 1.75 .67 1.75 1.75v5.5c0 1.09-.66 1.75-1.75 1.75h-10c-1.08 0-1.75-.66-1.75-1.75v-5.5c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "left", as: "body", d: "M6.5 9.5a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", cut: true, stone: true },
  { part: "right", as: "body", d: "M13 9.5a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", cut: true, stone: true },
  { part: "dial", as: "line", d: "M7.5 7h1", cut: true },
]

/* It thumps to the beat. */
const thumping = settle(0.3)
const motion: IconMotion = {
  handle: thumping,
  box: thumping,
  left: [thumping, beat("4.75px 9.5px")],
  right: [thumping, beat("11.25px 9.5px")],
  dial: thumping,
}

function BoomboxIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BoomboxIcon }
