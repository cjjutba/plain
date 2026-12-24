import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The two machines give a start and their lights blink. */
const motion: IconMotion = {
  top: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-0.8px)", offset: 0.34, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  bottom: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(0.8px)", offset: 0.34, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  light1: {
    duration: 460,
    frames: [
      { opacity: 1 },
      { opacity: 0.2, offset: 0.25 },
      { opacity: 1, offset: 0.5 },
      { opacity: 0.2, offset: 0.75 },
      { opacity: 1 },
    ],
  },
  light2: {
    delay: 120,
    duration: 460,
    frames: [
      { opacity: 1 },
      { opacity: 0.2, offset: 0.25 },
      { opacity: 1, offset: 0.5 },
      { opacity: 0.2, offset: 0.75 },
      { opacity: 1 },
    ],
  },
}

function ServerIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M3.4 1.4h9.2A2.4 2.4 0 0 1 15 3.8v1a2.4 2.4 0 0 1-2.4 2.4H3.4A2.4 2.4 0 0 1 1 4.8v-1a2.4 2.4 0 0 1 2.4-2.4ZM4.5 3.35a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0-1.9Z" {...SOLID} />
          <path data-part="bottom" d="M3.4 8.8h9.2A2.4 2.4 0 0 1 15 11.2v1a2.4 2.4 0 0 1-2.4 2.4H3.4A2.4 2.4 0 0 1 1 12.2v-1a2.4 2.4 0 0 1 2.4-2.4ZM4.5 10.75a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0-1.9Z" {...SOLID} />
        </>
      ) : (
        <>
          <g data-part="top">
            <path d="M3.75 1.75h8.5a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-8.5a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Z" />
            <path data-part="light1" d="M4.75 3.4a0.85 0.85 0 1 0 0 1.7 0.85 0.85 0 0 0 0-1.7Z" {...SOLID} />
          </g>
          <g data-part="bottom">
            <path d="M3.75 9.25h8.5a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-8.5a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Z" />
            <path data-part="light2" d="M4.75 10.9a0.85 0.85 0 1 0 0 1.7 0.85 0.85 0 0 0 0-1.7Z" {...SOLID} />
          </g>
        </>
      )}
    </Icon>
  )
}

export { ServerIcon }
