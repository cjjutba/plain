import { EASE_IN_OUT, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The hands sweep once round, run a little past the hour and tick back. */
const motion: IconMotion = {
  hands: {
    duration: 600,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_IN_OUT },
      { transform: "rotate(370deg)", offset: 0.8, easing: EASE_OUT },
      { transform: "rotate(360deg)" },
    ],
  },
}

function ClockIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="hands" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM8 3.75c0.41 0 0.75 0.34 0.75 0.75v3.07l2.03 1.18c0.36 0.21 0.48 0.67 0.27 1.03c-0.21 0.36-0.67 0.48-1.03 0.27l-2.4-1.4c-0.23-0.13-0.37-0.38-0.37-0.65v-3.5c0-0.41 0.34-0.75 0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="ring" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <path data-part="hands" d="M8 4.5V8l2.4 1.4" />
        </>
      )}
    </Icon>
  )
}

export { ClockIcon }
