import { Icon, blink, settle, stretch, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "claws", as: "body", d: "M4.75 4.4C4.6 2.6 3.7 1.75 2 1.75.9 3.5 1.75 5.3 3.75 5.75Z", stone: true },
  { part: "claws", as: "body", d: "M11.25 4.4c.15-1.8 1.05-2.65 2.75-2.65 1.1 1.75.25 3.55-1.75 4Z", stone: true },
  { part: "shell", as: "body", d: "M8 5.75c3.1 0 5 1.5 5 3.75S11.1 13 8 13s-5-1.25-5-3.5 1.9-3.75 5-3.75Z", low: true, joined: true },
  { part: "eyes", as: "line", d: "M6.4 9h.1M9.5 9h.1", cut: true },
  { part: "legs", as: "line", d: "M3 10.75l-1.5.75M4 12.4l-1.25 1.85M13 10.75l1.5.75M12 12.4l1.25 1.85" },
]

/* It snaps its claws. */
const motion: IconMotion = {
  claws: swing(9, "8px 8px"),
  shell: settle(0.3),
  eyes: [settle(0.3), blink("8px 9px")],
  legs: stretch(1.05),
}

function CrabIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CrabIcon }
