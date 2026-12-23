import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The tiles pop one after the other, round the clock. */
const motion: IconMotion = {
  a: {
    origin: "4.38px 4.38px",
    duration: 380,
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.65)", offset: 0.32, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
  b: {
    origin: "11.62px 4.38px",
    delay: 60,
    duration: 380,
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.65)", offset: 0.32, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
  d: {
    origin: "11.62px 11.62px",
    delay: 120,
    duration: 380,
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.65)", offset: 0.32, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
  c: {
    origin: "4.38px 11.62px",
    delay: 180,
    duration: 380,
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.65)", offset: 0.32, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function GridIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="a" d="M3.5 1.5h1.75a2 2 0 0 1 2 2v1.75a2 2 0 0 1 -2 2h-1.75a2 2 0 0 1 -2 -2v-1.75a2 2 0 0 1 2 -2Z" {...SOLID} />
          <path data-part="b" d="M10.75 1.5h1.75a2 2 0 0 1 2 2v1.75a2 2 0 0 1 -2 2h-1.75a2 2 0 0 1 -2 -2v-1.75a2 2 0 0 1 2 -2Z" {...SOLID} />
          <path data-part="c" d="M3.5 8.75h1.75a2 2 0 0 1 2 2v1.75a2 2 0 0 1 -2 2h-1.75a2 2 0 0 1 -2 -2v-1.75a2 2 0 0 1 2 -2Z" {...SOLID} />
          <path data-part="d" d="M10.75 8.75h1.75a2 2 0 0 1 2 2v1.75a2 2 0 0 1 -2 2h-1.75a2 2 0 0 1 -2 -2v-1.75a2 2 0 0 1 2 -2Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="a" d="M3.5 2.25h1.75a1.25 1.25 0 0 1 1.25 1.25v1.75a1.25 1.25 0 0 1 -1.25 1.25h-1.75a1.25 1.25 0 0 1 -1.25 -1.25v-1.75a1.25 1.25 0 0 1 1.25 -1.25Z" />
          <path data-part="b" d="M10.75 2.25h1.75a1.25 1.25 0 0 1 1.25 1.25v1.75a1.25 1.25 0 0 1 -1.25 1.25h-1.75a1.25 1.25 0 0 1 -1.25 -1.25v-1.75a1.25 1.25 0 0 1 1.25 -1.25Z" />
          <path data-part="c" d="M3.5 9.5h1.75a1.25 1.25 0 0 1 1.25 1.25v1.75a1.25 1.25 0 0 1 -1.25 1.25h-1.75a1.25 1.25 0 0 1 -1.25 -1.25v-1.75a1.25 1.25 0 0 1 1.25 -1.25Z" />
          <path data-part="d" d="M10.75 9.5h1.75a1.25 1.25 0 0 1 1.25 1.25v1.75a1.25 1.25 0 0 1 -1.25 1.25h-1.75a1.25 1.25 0 0 1 -1.25 -1.25v-1.75a1.25 1.25 0 0 1 1.25 -1.25Z" />
        </>
      )}
    </Icon>
  )
}

export { GridIcon }
