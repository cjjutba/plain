import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bun", as: "body", d: "M4.13 5.57l3.7-2.14c2.04-1.18 4.01-.65 5.19 1.39l.24 .41c1.18 2.04 .65 4.01-1.39 5.19l-3.7 2.14c-2.04 1.18-4.01 .65-5.19-1.39l-.24-.41c-1.18-2.04-.65-4.01 1.39-5.19Z", low: true },
  { part: "sausage", as: "body", d: "M2.53 8.97l9.05-5.22c1.02-.59 2.01-.32 2.6 .7l0 0c.59 1.02 .32 2.01-.7 2.6l-9.05 5.22c-1.02 .59-2.01 .32-2.6-.7l0 0c-.59-1.02-.32-2.01 .7-2.6Z", over: true, stone: true },
  { part: "sauce", as: "line", d: "M4.71 9.9c.2-.99 .69-1.28 1.65-.95s1.45 .04 1.65-.95s.69-1.28 1.65-.95s1.45 .04 1.65-.95", cut: true },
]

/* The sausage slides in the bun. */
const motion: IconMotion = {
  bun: settle(0.3),
  sausage: nudge(0.9, -0.5),
  sauce: nudge(0.9, -0.5),
}

function HotDogIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HotDogIcon }
