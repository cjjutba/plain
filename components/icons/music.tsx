import { EASE_IN_OUT, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It hops and sways to the beat. */
const motion: IconMotion = {
  note: {
    duration: 600,
    frames: [
      { transform: "translateY(0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translateY(-1.1px) rotate(-9deg)", offset: 0.24, easing: EASE_IN_OUT },
      { transform: "translateY(0px) rotate(7deg)", offset: 0.52, easing: EASE_IN_OUT },
      { transform: "translateY(-0.4px) rotate(-3deg)", offset: 0.78, easing: EASE_IN_OUT },
      { transform: "translateY(0px) rotate(0deg)" },
    ],
  },
}

function MusicIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="note" d="M6.5 11.9a2.5 2.5 0 1 1-1.5-2.29V3.9a1.75 1.75 0 0 1 1.4-1.72l5.75-1.15a1.75 1.75 0 0 1 2.1 1.72v7.5a2.5 2.5 0 1 1-1.5-2.29V5.3L6.5 6.55Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="note" d="M6 11.75V4.1a1 1 0 0 1 .8-.98l5.5-1.1a1 1 0 0 1 1.2.98v7.25M6 6.6l7.5-1.5M4.1 9.85a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM11.6 8.35a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8Z" />
        </>
      )}
    </Icon>
  )
}

export { MusicIcon }
