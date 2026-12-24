import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The prompt nudges forward and the line is typed again. */
const motion: IconMotion = {
  prompt: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.4px)", offset: 0.3, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  line: { draw: 5, delay: 80, duration: 420 },
}

function TerminalIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="prompt" d="M3 4.5 6.5 8 3 11.5" strokeWidth={2.25} />
          <path data-part="line" d="M8.75 11.75H13" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="prompt" d="M3 4.5 6.5 8 3 11.5" />
          <path data-part="line" d="M8.5 11.75H13" />
        </>
      )}
    </Icon>
  )
}

export { TerminalIcon }
