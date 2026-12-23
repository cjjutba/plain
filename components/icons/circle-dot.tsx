import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The centre beats once and the ring feels it. */
const motion: IconMotion = {
  dot: {
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.45)", offset: 0.28, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
  ring: {
    frames: [
      { transform: "scale(1)" },
      { transform: "scale(1)", offset: 0.3, easing: EASE_OUT },
      { transform: "scale(1.07)", offset: 0.52, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function CircleDotIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="ring" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM8 3.75a4.25 4.25 0 1 0 0 8.5 4.25 4.25 0 0 0 0 -8.5Z" {...SOLID} />
          <path data-part="dot" d="M8 5.25a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0 -5.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="ring" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <path data-part="dot" d="M8 5.9a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0 -4.2Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { CircleDotIcon }
