import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The prompt moves and the line is typed. */
const motion: IconMotion = {
  prompt: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(1px, 0px)" },
      { transform: "none" },
    ],
  },
  line: {
    easing: EASE_OUT,
    frames: [
      { strokeDasharray: "0 6" },
      { strokeDasharray: "6 6" },
    ],
  },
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
