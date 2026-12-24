import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* Both arrows dart back towards the senders, the second a beat behind the first. */
const motion: IconMotion = {
  front: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(0.6px, 0px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(-1.5px, 0px)", offset: 0.48, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  back: {
    delay: 70,
    duration: 430,
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(0.6px, 0px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(-1.75px, 0px)", offset: 0.48, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function ReplyAllIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="front" d="M4.75 4.25 1.5 7.5l3.25 3.25" strokeWidth={2} />
          <path data-part="back" d="M14.25 12.5v-1a4 4 0 0 0-4-4H5.5M8.75 4.25 5.5 7.5l3.25 3.25" strokeWidth={2} />
        </>
      ) : (
        <>
          <path data-part="front" d="M4.75 4.25 1.5 7.5l3.25 3.25" />
          <path data-part="back" d="M14.25 12.5v-1a4 4 0 0 0-4-4H5.5M8.75 4.25 5.5 7.5l3.25 3.25" />
        </>
      )}
    </Icon>
  )
}

export { ReplyAllIcon }
