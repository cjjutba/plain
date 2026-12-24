import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It draws back, darts out by the corner and springs home. */
const motion: IconMotion = {
  arrow: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-0.55px, 0.55px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(1.7px, -1.7px)", offset: 0.48, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function ArrowUpRightIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M4 12 12 4M5.5 4H12v6.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M4 12 12 4M5.5 4H12v6.5" />
        </>
      )}
    </Icon>
  )
}

export { ArrowUpRightIcon }
