import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It presses in and springs back out. */
const motion: IconMotion = {
  shape: {
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.8)", offset: 0.3, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function SquareIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="shape" d="M5 2h6a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-6a3 3 0 0 1 -3 -3v-6a3 3 0 0 1 3 -3Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="shape" d="M5 2.75h6a2.25 2.25 0 0 1 2.25 2.25v6a2.25 2.25 0 0 1 -2.25 2.25h-6a2.25 2.25 0 0 1 -2.25 -2.25v-6a2.25 2.25 0 0 1 2.25 -2.25Z" />
        </>
      )}
    </Icon>
  )
}

export { SquareIcon }
