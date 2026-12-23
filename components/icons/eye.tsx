import { EASE_IN_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* One blink. The upper lid comes down over the pupil and springs open wide. */
const motion: IconMotion = {
  upper: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_IN_OUT },
      { transform: "translateY(3.4px)", offset: 0.34, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  pupil: {
    frames: [
      { transform: "scaleY(1)", easing: EASE_IN_OUT },
      { transform: "scaleY(0.1)", offset: 0.34, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
  whole: {
    frames: [
      { transform: "scaleY(1)", easing: EASE_IN_OUT },
      { transform: "scaleY(0.15)", offset: 0.34, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
}

function EyeIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M8 2.75c3.1 0 5.58 1.98 6.93 4.94.09.2.09.42 0 .62C13.58 11.27 11.1 13.25 8 13.25S2.42 11.27 1.07 8.31a.75.75 0 0 1 0-.62C2.42 4.73 4.9 2.75 8 2.75ZM8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM8 6.25a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="upper" d="M1.75 8C3 5.25 5.25 3.5 8 3.5S13 5.25 14.25 8" />
          <path data-part="pupil" d="M8 6.25a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5Z" {...SOLID} />
          <path data-part="lower" d="M3.75 10.9C4.95 11.93 6.4 12.5 8 12.5s3.05-.57 4.25-1.6" />
        </>
      )}
    </Icon>
  )
}

export { EyeIcon }
