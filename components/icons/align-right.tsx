import { EASE_IN, EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The short lines pull away from the right edge, fall back and bounce off it. */
const motion: IconMotion = {
  mid: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-3px)", offset: 0.3, easing: EASE_IN },
      { transform: "translateX(0px)", offset: 0.58, easing: EASE_OUT },
      { transform: "translateX(-0.8px)", offset: 0.78, easing: EASE_IN },
      { transform: "translateX(0px)" },
    ],
  },
  low: {
    delay: 60,
    duration: 440,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-2px)", offset: 0.3, easing: EASE_IN },
      { transform: "translateX(0px)", offset: 0.58, easing: EASE_OUT },
      { transform: "translateX(-0.5px)", offset: 0.78, easing: EASE_IN },
      { transform: "translateX(0px)" },
    ],
  },
}

function AlignRightIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M2.25 4h11.5" strokeWidth={2.25} />
          <path data-part="mid" d="M6.75 8h7" strokeWidth={2.25} />
          <path data-part="low" d="M4.25 12h9.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="top" d="M2.25 4h11.5" />
          <path data-part="mid" d="M6.75 8h7" />
          <path data-part="low" d="M4.25 12h9.5" />
        </>
      )}
    </Icon>
  )
}

export { AlignRightIcon }
