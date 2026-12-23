import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The bars press down in turn and spring back up. */
const motion: IconMotion = {
  left: {
    origin: "8px 13.25px",
    duration: 420,
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(0.68)", offset: 0.32, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
  right: {
    origin: "8px 13.25px",
    delay: 80,
    duration: 420,
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(0.68)", offset: 0.32, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
}

function PauseIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="left" d="M4.5 2h0.75a1.75 1.75 0 0 1 1.75 1.75v8.5a1.75 1.75 0 0 1 -1.75 1.75h-0.75a1.75 1.75 0 0 1 -1.75 -1.75v-8.5a1.75 1.75 0 0 1 1.75 -1.75Z" {...SOLID} />
          <path data-part="right" d="M10.75 2h0.75a1.75 1.75 0 0 1 1.75 1.75v8.5a1.75 1.75 0 0 1 -1.75 1.75h-0.75a1.75 1.75 0 0 1 -1.75 -1.75v-8.5a1.75 1.75 0 0 1 1.75 -1.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="left" d="M4.5 2.75h0.75a1 1 0 0 1 1 1v8.5a1 1 0 0 1 -1 1h-0.75a1 1 0 0 1 -1 -1v-8.5a1 1 0 0 1 1 -1Z" />
          <path data-part="right" d="M10.75 2.75h0.75a1 1 0 0 1 1 1v8.5a1 1 0 0 1 -1 1h-0.75a1 1 0 0 1 -1 -1v-8.5a1 1 0 0 1 1 -1Z" />
        </>
      )}
    </Icon>
  )
}

export { PauseIcon }
