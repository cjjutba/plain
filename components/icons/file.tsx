import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The corner flicks up and springs back. */
const motion: IconMotion = {
  corner: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(1.25px, -1.25px)", offset: 0.32, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function FileIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="page" d="M5.25 1h3a.5.5 0 0 1 .5.5v2.75A2 2 0 0 0 10.75 6.25H13a.5.5 0 0 1 .5.5v5.5A2.75 2.75 0 0 1 10.75 15h-5.5a2.75 2.75 0 0 1-2.75-2.75v-8.5A2.75 2.75 0 0 1 5.25 1Z" {...SOLID} />
          <path data-part="corner" d="M9.75 1.85c0-.5.6-.75.95-.4l2.35 2.35c.35.35.1.95-.4.95H10.75a1 1 0 0 1-1-1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="page" d="M7.75 1.75H5.25a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2h5.5a2 2 0 0 0 2-2V7.25" />
          <path data-part="corner" d="M10.25 1.9v1.85a1 1 0 0 0 1 1h1.85" />
        </>
      )}
    </Icon>
  )
}

export { FileIcon }
