import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bits", as: "body", d: "M3.51 2.07l1.5 .55c.4 .15 .57 .49 .42 .9l-.55 1.5c-.15 .4-.49 .57-.9 .42l-1.5-.55c-.4-.15-.57-.49-.42-.9l.55-1.5c.15-.4 .49-.57 .9-.42Z", stone: true },
  { part: "bits", as: "body", d: "M13.75 4a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true },
  { part: "bits", as: "body", d: "M10.09 10.26l1.55-.41c.42-.11 .75 .08 .86 .49l.41 1.55c.11 .42-.08 .75-.49 .86l-1.55 .41c-.42 .11-.75-.08-.86-.49l-.41-1.55c-.11-.42 .08-.75 .49-.86Z", stone: true },
  { part: "ribbons", as: "line", d: "M8.5 1.5c-1 1.25 1 1.75 0 3.25s.75 1.75.25 2.75M2.5 8.75c1.25-.75 1.75 1 3 .25s1.75.75 2.5.25M4.75 12.25l-1 2" },
]

/* It rains down. */
const motion: IconMotion = {
  bits: nudge(0, 0.9),
  ribbons: nudge(0, 1.2),
}

function ConfettiIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ConfettiIcon }
