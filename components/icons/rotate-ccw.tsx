import { EASE_IN_OUT, EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It winds forward, then goes one full turn back to where it began. */
const motion: IconMotion = {
  arrow: {
    duration: 600,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(25deg)", offset: 0.2, easing: EASE_IN_OUT },
      { transform: "rotate(-360deg)" },
    ],
  },
}

function RotateCcwIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M2.95 5.75A5.6 5.6 0 1 1 2.4 8.6M2.75 2.5v3.25H6" strokeWidth={2.1} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M2.95 5.75A5.6 5.6 0 1 1 2.4 8.6M2.75 2.5v3.25H6" />
        </>
      )}
    </Icon>
  )
}

export { RotateCcwIcon }
