import { EASE_IN_OUT, EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The tail winds back and whips once round the letter, which ducks out of its way. */
const motion: IconMotion = {
  tail: {
    duration: 600,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(22deg)", offset: 0.2, easing: EASE_IN_OUT },
      { transform: "rotate(-360deg)" },
    ],
  },
  letter: {
    duration: 600,
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.7)", offset: 0.4, easing: SPRING },
      { transform: "scale(1)" },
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
