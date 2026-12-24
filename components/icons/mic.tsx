import { EASE_IN, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The head jumps with the voice, less each time, and lands back in the stand. */
const motion: IconMotion = {
  head: {
    duration: 600,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.75px)", offset: 0.2, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.4, easing: EASE_OUT },
      { transform: "translateY(-1px)", offset: 0.56, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.72, easing: EASE_OUT },
      { transform: "translateY(-0.4px)", offset: 0.86, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
}

function MicIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="head" d="M8 1h0a3.15 3.15 0 0 1 3.15 3.15v3.1a3.15 3.15 0 0 1 -3.15 3.15h0a3.15 3.15 0 0 1 -3.15 -3.15v-3.1a3.15 3.15 0 0 1 3.15 -3.15Z" {...SOLID} />
          <path data-part="stand" d="M2.4 7.25a5.6 5.6 0 0 0 11.2 0M8 12.85v1.4" />
        </>
      ) : (
        <>
          <path data-part="head" d="M8 1.75h0a2.4 2.4 0 0 1 2.4 2.4v3.1a2.4 2.4 0 0 1 -2.4 2.4h0a2.4 2.4 0 0 1 -2.4 -2.4v-3.1a2.4 2.4 0 0 1 2.4 -2.4Z" />
          <path data-part="stand" d="M2.95 7.25a5.05 5.05 0 0 0 10.1 0M8 12.3v1.95" />
        </>
      )}
    </Icon>
  )
}

export { MicIcon }
