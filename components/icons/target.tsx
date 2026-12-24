import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The rings close in on the middle. */
const motion: IconMotion = {
  outer: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "scale(0.92)" },
      { transform: "none" },
    ],
  },
  inner: {
    easing: EASE_OUT,
    delay: 50,
    duration: 350,
    frames: [
      { transform: "none" },
      { transform: "scale(0.8)" },
      { transform: "none" },
    ],
  },
  middle: {
    easing: EASE_OUT,
    delay: 100,
    duration: 300,
    frames: [
      { transform: "none" },
      { transform: "scale(1.3)" },
      { transform: "none" },
    ],
  },
}

function TargetIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="outer" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM8 2.9a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0 -10.2Z" {...SOLID} />
          <path data-part="inner" d="M8 4.1a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 0 0 0 -7.8ZM8 6.7a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0 -2.6Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="outer" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <path data-part="inner" d="M8 4.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0 -6.4Z" />
          <path data-part="middle" d="M8 7a1 1 0 1 0 0 2 1 1 0 0 0 0 -2Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { TargetIcon }
