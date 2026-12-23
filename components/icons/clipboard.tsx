import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The clip lifts, bites down again and the board takes the knock. */
const motion: IconMotion = {
  clip: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.5px)", offset: 0.32, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.6, easing: EASE_OUT },
      { transform: "translateY(-0.4px)", offset: 0.8, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  board: {
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(0px)", offset: 0.58, easing: EASE_OUT },
      { transform: "translateY(0.5px)", offset: 0.72, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function ClipboardIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="board" d="M11.3 2.25c1.5 0.03 2.7 1.25 2.7 2.75v7c0 1.52-1.23 2.75-2.75 2.75h-6.5c-1.52 0-2.75-1.23-2.75-2.75v-7c0-1.5 1.2-2.72 2.7-2.75v1.75c0 1.05 0.85 1.9 1.9 1.9h2.8c1.05 0 1.9-0.85 1.9-1.9Z" {...SOLID} />
          <path data-part="clip" d="M7.35 1.05h1.3a1.7 1.7 0 0 1 1.7 1.7v0.5a1.7 1.7 0 0 1 -1.7 1.7h-1.3a1.7 1.7 0 0 1 -1.7 -1.7v-0.5a1.7 1.7 0 0 1 1.7 -1.7Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="board" d="M4.1 3.1A2 2 0 0 0 2.75 5v7a2 2 0 0 0 2 2h6.5a2 2 0 0 0 2-2V5a2 2 0 0 0-1.35-1.9" />
          <path data-part="clip" d="M7.35 1.75h1.3a1 1 0 0 1 1 1v0.5a1 1 0 0 1 -1 1h-1.3a1 1 0 0 1 -1 -1v-0.5a1 1 0 0 1 1 -1Z" />
        </>
      )}
    </Icon>
  )
}

export { ClipboardIcon }
