import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It draws back, darts towards the sender and springs home. */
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

function ReplyIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M13.5 12.75V11.5a4 4 0 0 0-4-4h-7M6.25 3.75 2.5 7.5l3.75 3.75" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M13.5 12.75V11.5a4 4 0 0 0-4-4h-7M6.25 3.75 2.5 7.5l3.75 3.75" />
        </>
      )}
    </Icon>
  )
}

export { ReplyIcon }
