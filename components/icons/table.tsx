import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lines are ruled, first across and then down. The solid cells fill in the same order. */
const motion: IconMotion = {
  row: {
    easing: EASE_OUT,
    duration: 260,
    frames: [
      { strokeDasharray: "0 12" },
      { strokeDasharray: "12 12" },
    ],
  },
  column: {
    easing: EASE_OUT,
    delay: 140,
    duration: 260,
    frames: [
      { strokeDasharray: "0 8" },
      { strokeDasharray: "8 8" },
    ],
  },
  one: {
    duration: 200,
    frames: [
      { opacity: 0.2 },
      { opacity: 1 },
    ],
  },
  two: {
    delay: 70,
    duration: 200,
    frames: [
      { opacity: 0.2 },
      { opacity: 1 },
    ],
  },
  three: {
    delay: 140,
    duration: 200,
    frames: [
      { opacity: 0.2 },
      { opacity: 1 },
    ],
  },
  four: {
    delay: 200,
    duration: 200,
    frames: [
      { opacity: 0.2 },
      { opacity: 1 },
    ],
  },
}

function TableIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="head" d="M4 2h8a2.75 2.75 0 0 1 2.75 2.75v0.6a0.4 0.4 0 0 1 -0.4 0.4h-12.7a0.4 0.4 0 0 1 -0.4 -0.4v-0.6a2.75 2.75 0 0 1 2.75 -2.75Z" {...SOLID} />
          <path data-part="one" d="M1.65 6.75h3.95a0.4 0.4 0 0 1 0.4 0.4v1.95a0.4 0.4 0 0 1 -0.4 0.4h-3.95a0.4 0.4 0 0 1 -0.4 -0.4v-1.95a0.4 0.4 0 0 1 0.4 -0.4Z" {...SOLID} />
          <path data-part="two" d="M7.4 6.75h6.95a0.4 0.4 0 0 1 0.4 0.4v1.95a0.4 0.4 0 0 1 -0.4 0.4h-6.95a0.4 0.4 0 0 1 -0.4 -0.4v-1.95a0.4 0.4 0 0 1 0.4 -0.4Z" {...SOLID} />
          <path data-part="three" d="M1.65 10.5h3.95a0.4 0.4 0 0 1 0.4 0.4v2.7a0.4 0.4 0 0 1 -0.4 0.4h-1.6a2.75 2.75 0 0 1 -2.75 -2.75v-0.35a0.4 0.4 0 0 1 0.4 -0.4Z" {...SOLID} />
          <path data-part="four" d="M7.4 10.5h6.95a0.4 0.4 0 0 1 0.4 0.4v0.35a2.75 2.75 0 0 1 -2.75 2.75h-4.6a0.4 0.4 0 0 1 -0.4 -0.4v-2.7a0.4 0.4 0 0 1 0.4 -0.4Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="frame" d="M4.25 2.75h7.5a2.25 2.25 0 0 1 2.25 2.25v6a2.25 2.25 0 0 1 -2.25 2.25h-7.5a2.25 2.25 0 0 1 -2.25 -2.25v-6a2.25 2.25 0 0 1 2.25 -2.25Z" />
          <path data-part="row" d="M2 6.25h12" />
          <path data-part="row" d="M2 9.75h12" />
          <path data-part="column" d="M6.5 6.25v7" />
        </>
      )}
    </Icon>
  )
}

export { TableIcon }
