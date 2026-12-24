import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The corners pull apart, then pinch in. */
const motion: IconMotion = {
  top: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(0.6px, -0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(-1.1px, 1.1px)", offset: 0.46, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  bottom: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-0.6px, 0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(1.1px, -1.1px)", offset: 0.46, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function ShrinkIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M13.25 6.75H9.5V3M9.5 6.75l3.75-3.75" strokeWidth={2.1} />
          <path data-part="bottom" d="M2.75 9.25H6.5V13M6.5 9.25 2.75 13" strokeWidth={2.1} />
        </>
      ) : (
        <>
          <path data-part="top" d="M13.25 6.75H9.5V3M9.5 6.75l3.75-3.75" />
          <path data-part="bottom" d="M2.75 9.25H6.5V13M6.5 9.25 2.75 13" />
        </>
      )}
    </Icon>
  )
}

export { ShrinkIcon }
