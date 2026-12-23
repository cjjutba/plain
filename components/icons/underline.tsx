import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The letter hops and the line is drawn under it again. */
const motion: IconMotion = {
  letter: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1px)", offset: 0.3, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  line: { draw: 9, duration: 460 },
}

function UnderlineIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="letter" d="M4.5 2.75v4.25a3.5 3.5 0 0 0 7 0V2.75" strokeWidth={2.25} />
          <path data-part="line" d="M3.75 13.75h8.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="letter" d="M4.5 2.5v4.75a3.5 3.5 0 0 0 7 0V2.5" />
          <path data-part="line" d="M3.75 13.75h8.5" />
        </>
      )}
    </Icon>
  )
}

export { UnderlineIcon }
