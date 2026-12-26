import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wallet", as: "body", d: "M4 2.5h5.9c1 0 1.6.5 1.6 1.5v.5h.25c1.85 0 2.75.9 2.75 2.75v3.5c0 1.85-.9 2.75-2.75 2.75h-7.5C2.4 13.5 1.5 12.6 1.5 10.75V5C1.5 3.4 2.4 2.5 4 2.5Z", low: true, joined: true },
  { part: "wallet", as: "line", d: "M4 4.5h7.5", cut: true },
  { part: "clasp", as: "line", d: "M14.5 7.5H12a1.5 1.5 0 0 0 0 3h2.5", cut: true, stone: true },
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
