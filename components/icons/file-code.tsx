import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The corner flicks up and the brackets spring apart. */
const motion: IconMotion = {
  corner: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(1.1px, -1.1px)", offset: 0.32, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  left: {
    delay: 60,
    duration: 440,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-0.9px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  right: {
    delay: 60,
    duration: 440,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(0.9px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function FileCodeIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="page" d="M5.25 1h3a.5.5 0 0 1 .5.5v2.75A2 2 0 0 0 10.75 6.25H13a.5.5 0 0 1 .5.5v5.5A2.75 2.75 0 0 1 10.75 15h-5.5a2.75 2.75 0 0 1-2.75-2.75v-8.5A2.75 2.75 0 0 1 5.25 1ZM7.17 7.79c0.26 0.23 0.28 0.63 0.05 0.88l-0.97 1.08l0.97 1.08c0.23 0.26 0.21 0.65-0.05 0.88c-0.26 0.23-0.65 0.21-0.88-0.05l-1.35-1.5c-0.21-0.24-0.21-0.6 0-0.84l1.35-1.5c0.23-0.26 0.63-0.28 0.88-0.05ZM8.83 7.79c0.26-0.23 0.65-0.21 0.88 0.05l1.35 1.5c0.21 0.24 0.21 0.6 0 0.84l-1.35 1.5c-0.23 0.26-0.63 0.28-0.88 0.05c-0.26-0.23-0.28-0.63-0.05-0.88l0.97-1.08l-0.97-1.08c-0.23-0.26-0.21-0.65 0.05-0.88Z" {...SOLID} />
          <path data-part="corner" d="M9.75 1.85c0-.5.6-.75.95-.4l2.35 2.35c.35.35.1.95-.4.95H10.75a1 1 0 0 1-1-1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="page" d="M7.75 1.75H5.25a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2h5.5a2 2 0 0 0 2-2V7.25" />
          <path data-part="corner" d="M10.25 1.9v1.85a1 1 0 0 0 1 1h1.85" />
          <path data-part="left" d="M6.75 8.25 5.4 9.75l1.35 1.5" />
          <path data-part="right" d="M9.25 8.25l1.35 1.5-1.35 1.5" />
        </>
      )}
    </Icon>
  )
}

export { FileCodeIcon }
