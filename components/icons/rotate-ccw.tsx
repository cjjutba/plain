import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* One full turn, back to where it began. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "rotate(0deg)" },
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
