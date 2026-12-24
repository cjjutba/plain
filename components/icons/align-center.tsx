import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The short lines slide off the middle and spring back to it. */
const motion: IconMotion = {
  mid: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-2px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  low: {
    delay: 70,
    duration: 430,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.5px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function AlignCenterIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M2.25 4h11.5" strokeWidth={2.25} />
          <path data-part="mid" d="M4.5 8h7" strokeWidth={2.25} />
          <path data-part="low" d="M3.25 12h9.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="top" d="M2.25 4h11.5" />
          <path data-part="mid" d="M4.5 8h7" />
          <path data-part="low" d="M3.25 12h9.5" />
        </>
      )}
    </Icon>
  )
}

export { AlignCenterIcon }
