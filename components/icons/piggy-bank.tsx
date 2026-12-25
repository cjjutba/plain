import { Icon, hop, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pig", as: "body", d: "M6.75 4.5h2.4c.45 0 .8-.1 1.15-.4l.9-.75c.4-.35.9-.1.9.45v1.35c.55.45.95 1 1.2 1.6.1.25.25.35.5.35.5 0 .7.25.7.75v1.4c0 .5-.2.75-.7.75-.3 0-.5.1-.65.35-.3.5-.7.95-1.15 1.3v1.1c0 .5-.25.75-.75.75h-.85c-.45 0-.7-.2-.75-.65l-.05-.35H6.65l-.05.35c-.05.45-.3.65-.75.65H5c-.5 0-.75-.25-.75-.75v-1.1C2.95 10.7 2.25 9.6 2.25 8.5c0-2.4 1.85-4 4.5-4Z" },
  { part: "slot", as: "line", d: "M6.75 7h2", cut: true },
  { part: "eye", as: "dot", d: "M11.9 7.6a.65 .65 0 1 1 -1.3 0a.65 .65 0 1 1 1.3 0Z", cut: true },
  { part: "coin", as: "line", d: "M6.25 2.1h2", stone: true },
]

/* A coin drops in and the pig hops. */
const motion: IconMotion = {
  pig: hop(0.8, "8px 13.5px", { delay: 80 }),
  slot: hop(0.8, "8px 13.5px", { delay: 80 }),
  eye: hop(0.8, "8px 13.5px", { delay: 80 }),
  coin: nudge(0, 1.2),
}

function PiggyBankIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PiggyBankIcon }
