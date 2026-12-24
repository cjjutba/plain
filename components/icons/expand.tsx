import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The corners pinch in, then pull away from each other. */
const motion: IconMotion = {
  out: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-0.6px, 0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(1.25px, -1.25px)", offset: 0.46, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  in: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(0.6px, -0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(-1.25px, 1.25px)", offset: 0.46, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function ExpandIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="out" d="M9.5 2.75h3.75V6.5M13.25 2.75 9.25 6.75" strokeWidth={2.1} />
          <path data-part="in" d="M6.5 13.25H2.75V9.5M2.75 13.25l4-4" strokeWidth={2.1} />
        </>
      ) : (
        <>
          <path data-part="out" d="M9.5 2.75h3.75V6.5M13.25 2.75 9.25 6.75" />
          <path data-part="in" d="M6.5 13.25H2.75V9.5M2.75 13.25l4-4" />
        </>
      )}
    </Icon>
  )
}

export { ExpandIcon }
