import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The bars sink and grow back from the ground, one after the other. */
const motion: IconMotion = {
  one: {
    origin: "8px 10.25px",
    duration: 440,
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(0.2)", offset: 0.3, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
  two: {
    origin: "8px 10.25px",
    delay: 70,
    duration: 440,
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(0.2)", offset: 0.3, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
  three: {
    origin: "8px 10.25px",
    delay: 140,
    duration: 440,
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(0.2)", offset: 0.3, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
}

function BarChartIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="axis" d="M2.25 2.75v8.5a2 2 0 0 0 2 2h9" />
          <path data-part="one" d="M6.25 8.5v1.5" strokeWidth={2.25} />
          <path data-part="two" d="M9.5 4.25V10" strokeWidth={2.25} />
          <path data-part="three" d="M12.75 6.25V10" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="axis" d="M2.5 2.75v8.5a2 2 0 0 0 2 2h8.75" />
          <path data-part="one" d="M6.25 8.25v2" />
          <path data-part="two" d="M9.25 4.25v6" />
          <path data-part="three" d="M12.25 6.25v4" />
        </>
      )}
    </Icon>
  )
}

export { BarChartIcon }
