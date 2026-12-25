import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "name", as: "line", d: "M2 9.5c2.5-1 5-4.75 4-6.75-.9-1.6-2.6.75-2.5 4 .1 3 1.35 4.4 2.75 3.25C7.4 9 7.75 7.4 8.6 7.4c.9 0 .1 2.1 1.15 2.2.9.1 1.1-1.35 1.9-1.35.7 0 .6 1.1 1.35 1.1.5 0 .9-.2 1.5-.6", stone: true },
  { part: "line", as: "line", d: "M2 13.25h12" },
]

/* It is signed. */
const motion: IconMotion = {
  name: draw(),
  line: settle(0.1),
}

function SignatureIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SignatureIcon }
