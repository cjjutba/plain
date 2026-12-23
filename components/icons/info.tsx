import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The dot squats, hops off the stem and lands on it. */
const motion: IconMotion = {
  dot: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(0.4px)", offset: 0.14, easing: EASE_OUT },
      { transform: "translateY(-1.5px)", offset: 0.4, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.64, easing: EASE_OUT },
      { transform: "translateY(-0.4px)", offset: 0.82, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  stem: {
    origin: "8px 11.25px",
    frames: [
      { transform: "scaleY(1)" },
      { transform: "scaleY(1)", offset: 0.6, easing: EASE_OUT },
      { transform: "scaleY(0.85)", offset: 0.74, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
  whole: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.4px)", offset: 0.3, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.58, easing: EASE_OUT },
      { transform: "translateY(-0.45px)", offset: 0.78, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
}

function InfoIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM8 4a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9ZM8 7c0.41 0 0.75 0.34 0.75 0.75v3.5c0 0.41-0.34 0.75-0.75 0.75c-0.41 0-0.75-0.34-0.75-0.75v-3.5c0-0.41 0.34-0.75 0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="ring" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <path data-part="dot" d="M8 4a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9Z" {...SOLID} />
          <path data-part="stem" d="M8 7.75v3.5" />
        </>
      )}
    </Icon>
  )
}

export { InfoIcon }
