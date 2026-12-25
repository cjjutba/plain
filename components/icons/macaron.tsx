import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M2.25 6.1C2.25 3.7 4.4 2.5 8 2.5s5.75 1.2 5.75 3.6c0 .6-.25.9-.85.9H3.1c-.6 0-.85-.3-.85-.9Z", low: true },
  { part: "cream", as: "line", d: "M2.5 8.5h11", stone: true },
  { part: "low", as: "body", d: "M13.75 10.9C13.75 13.3 11.6 14.5 8 14.5s-5.75-1.2-5.75-3.6c0-.6 .25-.9 .85-.9l9.8 0c.6 0 .85 .3 .85 .9Z", low: true },
]

/* A little bite. */
const motion: IconMotion = {
  top: nudge(0, 0.6),
  cream: stretch(1.06),
  low: nudge(0, -0.6),
}

function MacaronIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MacaronIcon }
