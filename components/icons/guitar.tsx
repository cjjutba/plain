import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "neck", as: "line", d: "M13.78 2.22l-3.78 3.78", low: true },
  { part: "pegs", as: "line", d: "M12.23 1.67l2.1 2.1M13.28 .61l2.1 2.1", joined: true, stone: true },
  { part: "body", as: "body", d: "M10.16 5.84c1.05 1.05 1.22 2.4 .26 3.35c-.49 .49-.92 .66-1.22 .95c-.49 .49 .13 1.78-1.12 3.03c-1.32 1.32-3.12 .95-4.67-.59s-1.91-3.35-.59-4.67c1.25-1.25 2.53-.62 3.03-1.12c.3-.3 .46-.72 .95-1.22C7.76 4.62 9.11 4.79 10.16 5.84Z", joined: true },
  { part: "hole", as: "body", d: "M7.79 9.72a1.07 1.07 0 1 1 -1.51-1.51a1.07 1.07 0 1 1 1.51 1.51Z", cut: true },
  { part: "bridge", as: "line", d: "M4.4 10.28l1.32 1.32", cut: true },
]

/* The strings are strummed. */
const motion: IconMotion = {
  neck: swing(4, "5px 11px"),
  pegs: swing(4, "5px 11px"),
  body: swing(4, "5px 11px"),
  hole: swing(4, "5px 11px"),
  bridge: swing(4, "5px 11px"),
}

function GuitarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GuitarIcon }
