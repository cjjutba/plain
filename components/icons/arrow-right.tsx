import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It draws back, darts the way it points and springs home. */
const motion: IconMotion = {
  arrow: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-0.75px, 0px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(2.25px, 0px)", offset: 0.48, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function ArrowRightIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M2.75 8h10.5M9 3.75 13.25 8 9 12.25" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M2.75 8h10.5M9 3.75 13.25 8 9 12.25" />
        </>
      )}
    </Icon>
  )
}

export { ArrowRightIcon }
