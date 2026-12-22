import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The short lines settle on the middle. */
const motion: IconMotion = {
  mid: {
    easing: EASE_OUT,
    frames: [
      { transform: "translateX(-1.75px)" },
      { transform: "none" },
    ],
  },
  low: {
    easing: EASE_OUT,
    delay: 50,
    duration: 350,
    frames: [
      { transform: "translateX(1px)" },
      { transform: "none" },
    ],
  },
}

function AlignCenterIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M2.25 4h11.5" strokeWidth={2.25} />
          <path data-part="mid" d="M4.5 8h7" strokeWidth={2.25} />
          <path data-part="low" d="M3.25 12h9.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="top" d="M2.25 4h11.5" />
          <path data-part="mid" d="M4.5 8h7" />
          <path data-part="low" d="M3.25 12h9.5" />
        </>
      )}
    </Icon>
  )
}

export { AlignCenterIcon }
