import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The corner flicks up and the mark tilts its head, one way and then the other. */
const motion: IconMotion = {
  corner: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(1.1px, -1.1px)", offset: 0.32, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  mark: {
    origin: "8px 10.5px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-18deg)", offset: 0.26 },
      { transform: "rotate(12deg)", offset: 0.56 },
      { transform: "rotate(-4deg)", offset: 0.82 },
      { transform: "rotate(0deg)" },
    ],
  },
}

function FileQuestionIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="page" d="M5.25 1h3a.5.5 0 0 1 .5.5v2.75A2 2 0 0 0 10.75 6.25H13a.5.5 0 0 1 .5.5v5.5A2.75 2.75 0 0 1 10.75 15h-5.5a2.75 2.75 0 0 1-2.75-2.75v-8.5A2.75 2.75 0 0 1 5.25 1ZM6.6 9.28c-0.37 0-0.67-0.3-0.67-0.67c0.03-0.56 0.26-1.17 0.6-1.5c0.34-0.34 0.95-0.57 1.47-0.57c0.52 0 1.11 0.23 1.45 0.54c0.35 0.31 0.62 0.89 0.62 1.39c0 1.29-1.4 1.95-1.4 1.95c-0.07 0.23-0.26 0.4-0.49 0.44c-0.23 0.04-0.47-0.04-0.62-0.23c-0.15-0.19-0.18-0.44-0.08-0.65c0 0 0.03-0.35 0.22-0.57c0.18-0.21 0.43-0.39 0.6-0.51c0.35-0.25 0.42-0.23 0.42-0.43c0-0.2-0.02-0.25-0.18-0.39c-0.16-0.15-0.27-0.19-0.55-0.19c-0.28 0-0.37 0.04-0.53 0.19c-0.16 0.15-0.22 0.24-0.2 0.54c0 0.37-0.3 0.68-0.67 0.68ZM8 11.6a0.8 0.8 0 1 0 0 1.6 0.8 0.8 0 0 0 0 -1.6Z" {...SOLID} />
          <path data-part="corner" d="M9.75 1.85c0-.5.6-.75.95-.4l2.35 2.35c.35.35.1.95-.4.95H10.75a1 1 0 0 1-1-1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="page" d="M7.75 1.75H5.25a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2h5.5a2 2 0 0 0 2-2V7.25" />
          <path data-part="corner" d="M10.25 1.9v1.85a1 1 0 0 0 1 1h1.85" />
          <path data-part="mark" d="M6.6 8.6c0-.85.6-1.4 1.4-1.4s1.4.55 1.4 1.25c0 .95-1.4 1-1.4 1.95" strokeWidth={1.35} />
          <path data-part="mark" d="M8 11.6a0.8 0.8 0 1 0 0 1.6 0.8 0.8 0 0 0 0 -1.6Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { FileQuestionIcon }
