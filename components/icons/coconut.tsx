import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "straw", as: "line", d: "M8.5 6.5l1.4-4.1c.2-.6.5-.9 1.15-.9h1.7", stone: true },
  { part: "shell", as: "body", d: "M1.5 6.75h13c0 4.6-2.5 7.75-6.5 7.75S1.5 11.35 1.5 6.75Z", low: true, joined: true },
  { part: "rim", as: "line", d: "M4 9.25h.1M12 9.25h.1M8 11.5h.1", cut: true },
]

/* The straw stirs. */
const motion: IconMotion = {
  straw: swing(-9, "8.5px 7px"),
  shell: settle(0.3),
  rim: settle(0.3),
}

function CoconutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CoconutIcon }
