import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The hands run back a full turn and the arrow follows. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-35deg)" },
      { transform: "rotate(0deg)" },
    ],
  },
  hands: {
    easing: EASE_OUT,
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-360deg)" },
    ],
  },
}

function HistoryIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M2.95 5.75A5.6 5.6 0 1 1 2.4 8.6M2.75 2.6v3.15H5.4" strokeWidth={2.1} />
          <path data-part="hands" d="M8 5.75V8l1.5.9" strokeWidth={1.75} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M2.95 5.75A5.6 5.6 0 1 1 2.4 8.6M2.75 2.5v3.25H5.7" />
          <path data-part="hands" d="M8 5.25V8l1.9 1.15" />
        </>
      )}
    </Icon>
  )
}

export { HistoryIcon }
