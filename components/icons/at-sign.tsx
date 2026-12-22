import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The tail whips once round the letter. */
const motion: IconMotion = {
  tail: {
    easing: EASE_OUT,
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-360deg)" },
    ],
  },
}

function AtSignIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="letter" d="M8 5.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0 -4.8Z" strokeWidth={2.1} />
          <path data-part="tail" d="M10.4 5.4v3.35a1.8 1.8 0 0 0 3.6 0V8a6 6 0 1 0-2.5 4.87" strokeWidth={2.1} />
        </>
      ) : (
        <>
          <path data-part="letter" d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0 -5Z" />
          <path data-part="tail" d="M10.5 5.5v3.25a1.88 1.88 0 0 0 3.75 0V8a6.25 6.25 0 1 0-2.6 5.07" />
        </>
      )}
    </Icon>
  )
}

export { AtSignIcon }
