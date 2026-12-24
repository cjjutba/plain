import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The piece is lifted out at an angle, drops back into place and is pressed in. */
const motion: IconMotion = {
  piece: {
    duration: 600,
    frames: [
      { transform: "translate(0px, 0px) rotate(0deg) scale(1)", easing: EASE_OUT },
      { transform: "translate(1.25px, -1.5px) rotate(12deg) scale(1)", offset: 0.34, easing: EASE_IN },
      { transform: "translate(0px, 0px) rotate(0deg) scale(1)", offset: 0.56, easing: EASE_OUT },
      { transform: "translate(0px, 0px) rotate(0deg) scale(0.92)", offset: 0.66, easing: SPRING },
      { transform: "translate(0px, 0px) rotate(0deg) scale(1)" },
    ],
  },
}

function PuzzleIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="piece" d="M3.75 4h1.3a.45.45 0 0 0 .4-.65 1.8 1.8 0 1 1 3.4 0 .45.45 0 0 0 .4.65h.5A2.25 2.25 0 0 1 12 6.25v.5a.45.45 0 0 0 .65.4 1.8 1.8 0 1 1 0 3.4.45.45 0 0 0-.65.4v1.3a2.25 2.25 0 0 1-2.25 2.25h-6a2.25 2.25 0 0 1-2.25-2.25V10.95a.45.45 0 0 1 .65-.4 1.8 1.8 0 1 0 0-3.4.45.45 0 0 1-.65-.4v-.5A2.25 2.25 0 0 1 3.75 4Z" {...SOLID} />
      ) : (
        <path data-part="piece" d="M3.75 4.75h1.3a.6.6 0 0 0 .55-.85 1.7 1.7 0 1 1 3.1 0 .6.6 0 0 0 .55.85h.5a1.5 1.5 0 0 1 1.5 1.5v.5a.6.6 0 0 0 .85.55 1.7 1.7 0 1 1 0 3.1.6.6 0 0 0-.85.55v1.3a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5v-1.3a.6.6 0 0 1 .85-.55 1.7 1.7 0 1 0 0-3.1.6.6 0 0 1-.85-.55v-.5a1.5 1.5 0 0 1 1.5-1.5Z" />
      )}
    </Icon>
  )
}

export { PuzzleIcon }
