import { EASE_IN_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The globe turns half way round: its middle line closes to nothing and opens on the other side. */
const motion: IconMotion = {
  turn: {
    duration: 600,
    easing: EASE_IN_OUT,
    frames: [
      { transform: "scaleX(1)" },
      { transform: "scaleX(-1)" },
    ],
  },
}

function GlobeIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path d="M1.02 7.5A7 7 0 0 1 6.5 1.16C5.45 2.9 4.95 5 4.9 7.5ZM1.02 8.5A7 7 0 0 0 6.5 14.84C5.45 13.1 4.95 11 4.9 8.5ZM14.98 7.5A7 7 0 0 0 9.5 1.16C10.55 2.9 11.05 5 11.1 7.5ZM14.98 8.5A7 7 0 0 1 9.5 14.84C10.55 13.1 11.05 11 11.1 8.5Z" {...SOLID} />
          <path data-part="turn" d="M5.9 7.5C5.97 4.9 6.7 2.6 8 1.1C9.3 2.6 10.03 4.9 10.1 7.5ZM5.9 8.5C5.97 11.1 6.7 13.4 8 14.9C9.3 13.4 10.03 11.1 10.1 8.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5ZM1.75 8h12.5" />
          <path data-part="turn" d="M8 1.75c1.7 1.75 2.6 3.85 2.6 6.25s-0.9 4.5 -2.6 6.25c-1.7 -1.75 -2.6 -3.85 -2.6 -6.25s0.9 -4.5 2.6 -6.25Z" />
        </>
      )}
    </Icon>
  )
}

export { GlobeIcon }
