import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wallet", as: "body", d: "M4.5 2.5h6.9c1 0 1.6.6 1.6 1.6v.9c.8.4 1.25 1.15 1.25 2.2v2c0 3-1.6 4.55-4.6 4.55h-3.3c-3 0-4.6-1.55-4.6-4.55V5.25C1.75 3.5 2.75 2.5 4.5 2.5Z" },
  { part: "wallet", as: "line", d: "M4.6 5.4h5.6", cut: true },
  { part: "clasp", as: "dot", d: "M9.62 9.2a1.38 1.38 0 1 0 2.76 0a1.38 1.38 0 1 0 -2.76 0Z", cut: true, stone: true },
]

/* It hops and the clasp snaps shut. */
const motion: IconMotion = {
  wallet: hop(1.1, "8px 13.75px"),
  clasp: hop(1.6, "8px 13.75px"),
}

function WalletIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WalletIcon }
