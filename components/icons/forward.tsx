import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It pushes on to the next person. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(1.5px, 0px)" },
      { transform: "none" },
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
