import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It stands up straight, then leans. */
const motion: IconMotion = {
  letter: {
    easing: EASE_OUT,
    frames: [
      { transform: "skewX(14deg)" },
      { transform: "skewX(-5deg)" },
      { transform: "none" },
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
