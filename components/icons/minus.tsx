import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The line draws in to its middle and springs back out. */
const motion: IconMotion = {
  line: {
    frames: [
      { transform: "scaleX(1)", easing: EASE_OUT },
      { transform: "scaleX(0.45)", offset: 0.32, easing: SPRING },
      { transform: "scaleX(1)" },
    ],
  },
}

function MinusIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="line" d="M3 8h10" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="line" d="M3 8h10" />
        </>
      )}
    </Icon>
  )
}

export { MinusIcon }
