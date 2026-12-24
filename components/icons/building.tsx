import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lights come on, one window after another. The solid one grows from the ground. */
const motion: IconMotion = {
  one: {
    delay: 0,
    duration: 160,
    easing: EASE_OUT,
    frames: [
      { opacity: 0 },
      { opacity: 1 },
    ],
  },
  two: {
    delay: 70,
    duration: 160,
    easing: EASE_OUT,
    frames: [
      { opacity: 0 },
      { opacity: 1 },
    ],
  },
  three: {
    delay: 140,
    duration: 160,
    easing: EASE_OUT,
    frames: [
      { opacity: 0 },
      { opacity: 1 },
    ],
  },
  four: {
    delay: 210,
    duration: 160,
    easing: EASE_OUT,
    frames: [
      { opacity: 0 },
      { opacity: 1 },
    ],
  },
  whole: {
    origin: "8px 15px",
    easing: EASE_OUT,
    frames: [
      { transform: "scaleY(0.82)" },
      { transform: "none" },
    ],
  },
}

function BuildingIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="whole" d="M5.25 1h5.5a3 3 0 0 1 3 3v9.5h.75a.75.75 0 0 1 0 1.5H9.6v-2.2a1.6 1.6 0 0 0-3.2 0V15H1.5a.75.75 0 0 1 0-1.5h.75V4a3 3 0 0 1 3-3ZM6.1 4a1 1 0 1 0 0 2 1 1 0 0 0 0 -2ZM9.9 4a1 1 0 1 0 0 2 1 1 0 0 0 0 -2ZM6.1 7.1a1 1 0 1 0 0 2 1 1 0 0 0 0 -2ZM9.9 7.1a1 1 0 1 0 0 2 1 1 0 0 0 0 -2Z" {...SOLID} />
      ) : (
        <>
          <path data-part="wall" d="M3 14.25V4a2.25 2.25 0 0 1 2.25-2.25h5.5A2.25 2.25 0 0 1 13 4v10.25M1.5 14.25h13" />
          <path data-part="door" d="M6.4 14.25v-1.4a1.6 1.6 0 0 1 3.2 0v1.4" />
          <path data-part="one" d="M6.1 4.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
          <path data-part="two" d="M9.9 4.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
          <path data-part="three" d="M6.1 7.2a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
          <path data-part="four" d="M9.9 7.2a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { BuildingIcon }
