import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It draws back, pushes on to the next person and springs home. */
const motion: IconMotion = {
  arrow: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-0.6px, 0px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(2px, 0px)", offset: 0.48, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function ForwardIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M2.5 12.75v-1.25c0-2.21 1.79-4 4-4h7M9.75 3.75l3.75 3.75l-3.75 3.75" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M2.5 12.75v-1.25c0-2.21 1.79-4 4-4h7M9.75 3.75l3.75 3.75l-3.75 3.75" />
        </>
      )}
    </Icon>
  )
}

export { ForwardIcon }
