import { EASE_IN, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The dots hop in turn. */
const motion: IconMotion = {
  one: {
    duration: 340,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.9px)", offset: 0.4, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.76, easing: EASE_OUT },
      { transform: "translateY(-0.4px)", offset: 0.88, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  two: {
    delay: 80,
    duration: 340,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.9px)", offset: 0.4, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.76, easing: EASE_OUT },
      { transform: "translateY(-0.4px)", offset: 0.88, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  three: {
    delay: 160,
    duration: 340,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.9px)", offset: 0.4, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.76, easing: EASE_OUT },
      { transform: "translateY(-0.4px)", offset: 0.88, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
}

function MoreIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="one" d="M3 6.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0 -3.2Z" {...SOLID} />
          <path data-part="two" d="M8 6.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0 -3.2Z" {...SOLID} />
          <path data-part="three" d="M13 6.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0 -3.2Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="one" d="M3 6.85a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0 -2.3Z" {...SOLID} />
          <path data-part="two" d="M8 6.85a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0 -2.3Z" {...SOLID} />
          <path data-part="three" d="M13 6.85a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0 -2.3Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { MoreIcon }
