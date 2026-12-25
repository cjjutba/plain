import { Icon, settle, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8 1.65c-1.81 0-3.1 1.29-3.1 3.1s1.29 3.1 3.1 3.1 3.1-1.29 3.1-3.1-1.29-3.1-3.1-3.1Z", stone: true },
  { part: "shoulders", as: "body", d: "M8 10c3.2 0 5.25 1.05 5.25 2.6 0 1.1-.95 1.65-2.5 1.65h-5.5c-1.55 0-2.5-.55-2.5-1.65C2.75 11.05 4.8 10 8 10Z" },
]

/* A nod: the head dips and the shoulders follow. */
const motion: IconMotion = {
  head: shift(0, 1.1),
  shoulders: settle(0.4, { delay: 90 }),
}

function UserIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserIcon }
