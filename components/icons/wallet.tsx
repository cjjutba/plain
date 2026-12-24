import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It hops and the clasp snaps shut. */
const motion: IconMotion = {
  wallet: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.5px)", offset: 0.28, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.52, easing: EASE_OUT },
      { transform: "translateY(-0.4px)", offset: 0.72, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  clasp: {
    origin: "11px 9.4px",
    frames: [
      { transform: "scale(1)" },
      { transform: "scale(1)", offset: 0.5, easing: EASE_OUT },
      { transform: "scale(1.5)", offset: 0.66, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function WalletIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="wallet" d="M3.75 1.5h7A2.25 2.25 0 0 1 13 3.75H4.5a.75.75 0 0 0 0 1.5H12a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3v-7A2.75 2.75 0 0 1 3.75 1.5ZM11 8.55a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" {...SOLID} />
        </>
      ) : (
        <>
          <g data-part="wallet">
            <path d="M12.25 5.25V4a1.75 1.75 0 0 0-1.75-1.75H4A2.25 2.25 0 0 0 1.75 4.5v6.75A2.25 2.25 0 0 0 4 13.5h8a2.25 2.25 0 0 0 2.25-2.25V7.5A2.25 2.25 0 0 0 12 5.25H4.5" />
            <path data-part="clasp" d="M11 8.45a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0-1.9Z" {...SOLID} />
          </g>
        </>
      )}
    </Icon>
  )
}

export { WalletIcon }
