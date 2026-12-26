import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hands", as: "body", d: "M3.5 4.5C3.5 4.25 3.65 4.13 3.89 4.18L6.43 4.69C7.4 4.88 8.6 4.88 9.57 4.69L12.11 4.18C12.35 4.13 12.5 4.25 12.5 4.5L12.5 8.4C12.5 9.14 12.18 9.93 11.66 10.46L9.88 12.28C8.84 13.35 7.53 13.38 6.45 12.36L4.38 10.42C3.83 9.91 3.5 9.14 3.5 8.4Z", joined: true },
  { part: "thumb", as: "line", d: "M8.4 5.1L6.2 7.35c-.5.5-.45 1.1 0 1.45.45.35 1.05.3 1.5-.15l1.05-1 3.1 2.75", cut: true, stone: true },
  { part: "fingers", as: "line", d: "M8.1 10.75l1.75 1.6", cut: true },
  { part: "cuffs", as: "body", d: "M2.05 3.25h.65c.5 0 .8 .3 .8 .8v5.65c0 .5-.3 .8-.8 .8h-.65c-.5 0-.8-.3-.8-.8v-5.65c0-.5 .3-.8 .8-.8Z", over: true, low: true },
  { part: "cuffs", as: "body", d: "M13.3 3.25h.65c.5 0 .8 .3 .8 .8v5.65c0 .5-.3 .8-.8 .8h-.65c-.5 0-.8-.3-.8-.8v-5.65c0-.5 .3-.8 .8-.8Z", over: true, low: true },
]

/* The two hands shake on it. */
const motion: IconMotion = {
  hands: settle(1),
  thumb: settle(1, { delay: 40 }),
  fingers: settle(1, { delay: 40 }),
  cuffs: settle(0.5, { delay: 30 }),
}

function HandshakeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HandshakeIcon }
