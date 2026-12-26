import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ends", as: "body", d: "M3.8 1.5h6.9c.5 0 .8 .3 .8 .8v.65c0 .5-.3 .8-.8 .8h-6.9c-.5 0-.8-.3-.8-.8v-.65c0-.5 .3-.8 .8-.8Z", low: true },
  { part: "ends", as: "body", d: "M3.8 12.25h6.9c.5 0 .8 .3 .8 .8v.65c0 .5-.3 .8-.8 .8h-6.9c-.5 0-.8-.3-.8-.8v-.65c0-.5 .3-.8 .8-.8Z", low: true },
  { part: "end", as: "line", d: "M10.5 6.25h.9c1.4 0 2.1.75 2.1 2v6.25", joined: true },
  { part: "spool", as: "body", d: "M4 3.75h6.5v8.5H4Z", joined: true, stone: true },
  { part: "turns", as: "line", d: "M4.25 7.5l6-1.25M4.25 10l6-1.25", cut: true },
]

/* The thread is pulled off the spool. */
const motion: IconMotion = {
  ends: settle(0.2),
  spool: settle(0.2),
  turns: settle(0.2),
  end: [settle(0.2), stretchY(1.12, "10.5px 6.25px")],
}

function ThreadIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ThreadIcon }
