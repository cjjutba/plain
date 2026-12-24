import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The page loads. The dot blinks and the address is typed in. */
const motion: IconMotion = {
  dot: {
    origin: "4.9px 6px",
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.3)", offset: 0.28, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
  bar: { draw: 4, delay: 100, duration: 400 },
  whole: {
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.9)", offset: 0.3, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function AppWindowIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M4 2h8a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-6a3 3 0 0 1 3 -3ZM4.9 5.05a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9ZM6.85 6c0-0.41 0.34-0.75 0.75-0.75h3.6c0.41 0 0.75 0.34 0.75 0.75c0 0.41-0.34 0.75-0.75 0.75h-3.6c-0.41 0-0.75-0.34-0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="frame" d="M4 2.75h8a2.25 2.25 0 0 1 2.25 2.25v6a2.25 2.25 0 0 1 -2.25 2.25h-8a2.25 2.25 0 0 1 -2.25 -2.25v-6a2.25 2.25 0 0 1 2.25 -2.25Z" />
          <path data-part="dot" d="M4.9 5.05a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9Z" {...SOLID} />
          <path data-part="bar" d="M7.6 6h3.6" />
        </>
      )}
    </Icon>
  )
}

export { AppWindowIcon }
