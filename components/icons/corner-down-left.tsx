import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The return key goes down and back up. */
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
