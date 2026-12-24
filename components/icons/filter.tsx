import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* Each line pinches in and springs out, the widest first, like a funnel. */
const motion: IconMotion = {
  wide: {
    duration: 420,
    frames: [
      { transform: "scaleX(1)", easing: EASE_OUT },
      { transform: "scaleX(0.7)", offset: 0.32, easing: SPRING },
      { transform: "scaleX(1)" },
    ],
  },
  mid: {
    delay: 70,
    duration: 420,
    frames: [
      { transform: "scaleX(1)", easing: EASE_OUT },
      { transform: "scaleX(0.55)", offset: 0.32, easing: SPRING },
      { transform: "scaleX(1)" },
    ],
  },
  narrow: {
    delay: 140,
    duration: 420,
    frames: [
      { transform: "scaleX(1)", easing: EASE_OUT },
      { transform: "scaleX(0.25)", offset: 0.32, easing: SPRING },
      { transform: "scaleX(1)" },
    ],
  },
}

function FilterIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="wide" d="M2.25 4h11.5" strokeWidth={2.25} />
          <path data-part="mid" d="M4.5 8h7" strokeWidth={2.25} />
          <path data-part="narrow" d="M6.75 12h2.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="wide" d="M2.25 4h11.5" />
          <path data-part="mid" d="M4.5 8h7" />
          <path data-part="narrow" d="M6.75 12h2.5" />
        </>
      )}
    </Icon>
  )
}

export { FilterIcon }
