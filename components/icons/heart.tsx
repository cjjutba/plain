import { EASE_IN_OUT, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It beats twice, the second time softer. */
const motion: IconMotion = {
  heart: {
    duration: 600,
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.86)", offset: 0.16, easing: EASE_OUT },
      { transform: "scale(1.12)", offset: 0.38, easing: EASE_IN_OUT },
      { transform: "scale(0.94)", offset: 0.58, easing: EASE_IN_OUT },
      { transform: "scale(1.05)", offset: 0.78, easing: EASE_IN_OUT },
      { transform: "scale(1)" },
    ],
  },
}

function HeartIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="heart" d="M8 14.4a1 1 0 0 1-.7-.3L2.35 9.1A4.05 4.05 0 0 1 8 3.3a4.05 4.05 0 0 1 5.65 5.8L8.7 14.1a1 1 0 0 1-.7.3Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="heart" d="M8 13.5 2.9 8.55a3.3 3.3 0 0 1 4.67-4.67L8 4.3l.43-.42a3.3 3.3 0 0 1 4.67 4.67Z" />
        </>
      )}
    </Icon>
  )
}

export { HeartIcon }
