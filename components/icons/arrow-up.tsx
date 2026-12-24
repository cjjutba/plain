import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It draws back, darts the way it points and springs home. */
const motion: IconMotion = {
  arrow: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(0px, 0.75px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(0px, -2.25px)", offset: 0.48, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function ArrowUpIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M8 13.25V2.75M3.75 7 8 2.75 12.25 7" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M8 13.25V2.75M3.75 7 8 2.75 12.25 7" />
        </>
      )}
    </Icon>
  )
}

export { ArrowUpIcon }
