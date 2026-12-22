import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It pulls back towards the sender. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(-1.5px, 0px)" },
      { transform: "none" },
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
