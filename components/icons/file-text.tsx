import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The corner lifts as the words are written in. */
const motion: IconMotion = {
  corner: {
    frames: [
      { transform: "none" },
      { transform: "translate(0.8px, -0.8px)" },
      { transform: "none" },
    ],
  },
  first: {
    easing: EASE_OUT,
    frames: [
      { strokeDasharray: "0 5" },
      { strokeDasharray: "5 5" },
    ],
  },
  second: {
    easing: EASE_OUT,
    delay: 100,
    duration: 300,
    frames: [
      { strokeDasharray: "0 4" },
      { strokeDasharray: "4 4" },
    ],
  },
}

function FileTextIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="page" d="M5.25 1h3a.5.5 0 0 1 .5.5v2.75A2 2 0 0 0 10.75 6.25H13a.5.5 0 0 1 .5.5v5.5A2.75 2.75 0 0 1 10.75 15h-5.5a2.75 2.75 0 0 1-2.75-2.75v-8.5A2.75 2.75 0 0 1 5.25 1ZM5.25 8.5c0-0.41 0.34-0.75 0.75-0.75h4c0.41 0 0.75 0.34 0.75 0.75c0 0.41-0.34 0.75-0.75 0.75h-4c-0.41 0-0.75-0.34-0.75-0.75ZM5.25 11.25c0-0.41 0.34-0.75 0.75-0.75h2.5c0.41 0 0.75 0.34 0.75 0.75c0 0.41-0.34 0.75-0.75 0.75h-2.5c-0.41 0-0.75-0.34-0.75-0.75Z" {...SOLID} />
          <path data-part="corner" d="M9.75 1.85c0-.5.6-.75.95-.4l2.35 2.35c.35.35.1.95-.4.95H10.75a1 1 0 0 1-1-1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="page" d="M7.75 1.75H5.25a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2h5.5a2 2 0 0 0 2-2V7.25" />
          <path data-part="corner" d="M10.25 1.9v1.85a1 1 0 0 0 1 1h1.85" />
          <path data-part="first" d="M6 8.5h4" />
          <path data-part="second" d="M6 11.25h2.5" />
        </>
      )}
    </Icon>
  )
}

export { FileTextIcon }
