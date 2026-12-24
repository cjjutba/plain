import { EASE_IN_OUT, EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The hands draw in and run back a full turn, as the arrow winds up, goes back with them and springs home. */
const motion: IconMotion = {
  arrow: {
    duration: 600,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(10deg)", offset: 0.18, easing: EASE_IN_OUT },
      { transform: "rotate(-35deg)", offset: 0.5, easing: SPRING },
      { transform: "rotate(0deg)" },
    ],
  },
  hands: {
    duration: 600,
    frames: [
      { transform: "rotate(0deg) scale(1)", easing: EASE_OUT },
      { transform: "rotate(10deg) scale(0.65)", offset: 0.18, easing: EASE_IN_OUT },
      { transform: "rotate(-370deg) scale(0.65)", offset: 0.8, easing: EASE_OUT },
      { transform: "rotate(-360deg) scale(1)" },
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
