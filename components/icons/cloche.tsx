import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "knob", as: "line", d: "M8 2.75h.1" },
  { part: "cover", as: "body", d: "M8 3.75c3.6 0 5.75 2.4 5.75 7H2.25c0-4.6 2.15-7 5.75-7Z", low: true },
  { part: "shine", as: "line", d: "M4.9 8.5c.25-1.1.85-1.8 1.85-2.15", cut: true },
  { part: "plate", as: "body", d: "M2.45 10.75h11.1c.74 0 1.2 .46 1.2 1.2v.1c0 .74-.46 1.2-1.2 1.2h-11.1c-.74 0-1.2-.46-1.2-1.2v-.1c0-.74 .46-1.2 1.2-1.2Z", joined: true, stone: true },
]

/* The cover is lifted. */
const motion: IconMotion = {
  knob: tip(-11, "2.4px 10.75px"),
  cover: tip(-11, "2.4px 10.75px"),
  shine: tip(-11, "2.4px 10.75px"),
  plate: settle(0.3, { delay: 430 }),
}

function ClocheIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClocheIcon }
