import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wires", as: "body", d: "M13.13 2.87C14.68 4.43 14.36 6.59 12.77 8.18C11.18 9.77 9.06 9.06 7.65 9.77L6.94 9.06L6.23 8.35C6.94 6.94 6.23 4.82 7.82 3.23C9.41 1.64 11.57 1.32 13.13 2.87Z", low: true },
  { part: "wires", as: "line", d: "M12.95 3.05l-5.83 5.83", cut: true },
  { part: "handle", as: "body", d: "M6.87 8.99l.14 .14c.44 .44 .44 .98 0 1.41l-2.65 2.65c-.44 .44-.98 .44-1.41 0l-.14-.14c-.44-.44-.44-.98 0-1.41l2.65-2.65c.44-.44 .98-.44 1.41 0Z", joined: true, stone: true },
]

/* It whisks. */
const motion: IconMotion = {
  wires: jiggle(9, "3px 13px"),
  handle: jiggle(9, "3px 13px"),
}

function WhiskIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WhiskIcon }
