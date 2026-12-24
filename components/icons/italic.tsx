import { EASE_IN_OUT, EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It stands up straight, leans too far and settles into its slant. */
const motion: IconMotion = {
  letter: {
    frames: [
      { transform: "skewX(0deg)", easing: EASE_OUT },
      { transform: "skewX(14deg)", offset: 0.3, easing: EASE_IN_OUT },
      { transform: "skewX(-9deg)", offset: 0.62, easing: EASE_IN_OUT },
      { transform: "skewX(0deg)" },
    ],
  },
}

function ItalicIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="letter" d="M6.75 3h4.5M4.75 13h4.5M9.25 3l-2.5 10" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="letter" d="M6.75 3h4.5M4.75 13h4.5M9.25 3l-2.5 10" />
        </>
      )}
    </Icon>
  )
}

export { ItalicIcon }
