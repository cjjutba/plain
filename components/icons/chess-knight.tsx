import { Icon, hold, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "knight", as: "body", d: "M6.5 2.75V1.5c3.9.5 6 2.9 6 6.4 0 1.5-.25 2.6-.5 3.6H5.25c0-2 .9-2.9 2.6-4.1-1.5.7-2.6.9-3.6 1.35-.8.35-1.6 0-1.9-.75-.25-.7.1-1.15.6-1.75C3.9 5 4.4 3.4 6.5 2.75Z", low: true },
  { part: "eye", as: "line", d: "M7.5 4.75h.1", cut: true, stone: true },
  { part: "base", as: "body", d: "M4.75 11.5h7c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-7c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", joined: true, stone: true },
]

/* It jumps, and rears up as it goes. */
const jumping = hop(1.1, "8px 14.5px")
const motion: IconMotion = {
  knight: [...jumping, hold({ rotate: -4 }, "8.5px 11.5px")],
  eye: [...jumping, hold({ rotate: -4 }, "8.5px 11.5px")],
  base: jumping,
}

function ChessKnightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChessKnightIcon }
