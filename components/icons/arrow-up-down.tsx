import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* One arrow darts up as the other darts down, a beat apart. */
const motion: IconMotion = {
  up: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateY(-1.75px)", offset: 0.48, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  down: {
    delay: 70,
    duration: 430,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateY(1.75px)", offset: 0.48, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function ArrowUpDownIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="up" d="M4.75 13V3M2.25 5.5 4.75 3l2.5 2.5" strokeWidth={2} />
          <path data-part="down" d="M11.25 3v10M8.75 10.5l2.5 2.5 2.5-2.5" strokeWidth={2} />
        </>
      ) : (
        <>
          <path data-part="up" d="M4.75 13V3M2.25 5.5 4.75 3l2.5 2.5" />
          <path data-part="down" d="M11.25 3v10M8.75 10.5l2.5 2.5 2.5-2.5" />
        </>
      )}
    </Icon>
  )
}

export { ArrowUpDownIcon }
