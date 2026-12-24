import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The roof is lifted off its columns and drops back, and the columns give a little. */
const motion: IconMotion = {
  roof: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.25px)", offset: 0.36, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.66, easing: EASE_OUT },
      { transform: "translateY(-0.35px)", offset: 0.83, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  columns: {
    origin: "8px 13.75px",
    frames: [
      { transform: "scaleY(1)" },
      { transform: "scaleY(1)", offset: 0.64, easing: EASE_OUT },
      { transform: "scaleY(0.92)", offset: 0.74, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
}

function LandmarkIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="roof" d="M7.4 1.18a1.3 1.3 0 0 1 1.2 0l5.7 2.9a.98.98 0 0 1-.44 1.85H2.14a.98.98 0 0 1-.44-1.85l5.7-2.9Z" {...SOLID} />
      ) : (
        <path data-part="roof" d="M7.72 1.97a.62.62 0 0 1 .56 0l5.35 2.73a.28.28 0 0 1-.13.53h-11a.28.28 0 0 1-.13-.53l5.35-2.73Z" />
      )}
      <path data-part="columns" d="M3.75 7.75v3M8 7.75v3M12.25 7.75v3" strokeWidth={variant === "solid" ? 2.25 : undefined} />
      <path d="M2 13.75h12" strokeWidth={variant === "solid" ? 2.25 : undefined} />
    </Icon>
  )
}

export { LandmarkIcon }
