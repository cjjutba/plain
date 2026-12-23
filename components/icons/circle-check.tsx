import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The ring takes a breath as the tick is drawn again. */
const motion: IconMotion = {
  ring: {
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.88)", offset: 0.3, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
  tick: { draw: 9, delay: 60, duration: 440 },
  whole: {
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.86)", offset: 0.3, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function CircleCheckIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM4.72 7.72c0.29-0.29 0.77-0.29 1.06 0l1.29 1.29l3.22-3.65c0.27-0.31 0.75-0.34 1.06-0.07c0.31 0.27 0.34 0.75 0.07 1.06l-3.75 4.25c-0.14 0.16-0.33 0.25-0.54 0.25c-0.21 0.01-0.41-0.07-0.55-0.22l-1.85-1.85c-0.29-0.29-0.29-0.77 0-1.06Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="ring" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <path data-part="tick" d="M5.25 8.25 7.1 10.1l3.75-4.25" />
        </>
      )}
    </Icon>
  )
}

export { CircleCheckIcon }
