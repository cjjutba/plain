import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The second arrow follows the first. */
const motion: IconMotion = {
  front: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(-1.25px, 0px)" },
      { transform: "none" },
    ],
  },
  back: {
    easing: EASE_OUT,
    delay: 60,
    duration: 340,
    frames: [
      { transform: "none" },
      { transform: "translate(-1.25px, 0px)" },
      { transform: "none" },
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
