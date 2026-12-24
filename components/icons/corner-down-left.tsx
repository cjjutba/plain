import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The return key: it draws back, darts to the start of the line and springs home. */
const motion: IconMotion = {
  arrow: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(0.6px, 0px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(-2px, 0px)", offset: 0.48, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function CornerDownLeftIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M13.25 3v3.75a2.5 2.5 0 0 1-2.5 2.5H3M6.5 5.75 3 9.25l3.5 3.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M13.25 3v3.75a2.5 2.5 0 0 1-2.5 2.5H3M6.5 5.75 3 9.25l3.5 3.5" />
        </>
      )}
    </Icon>
  )
}

export { CornerDownLeftIcon }
