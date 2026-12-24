import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The cups thump twice, in time with the beat. */
const motion: IconMotion = {
  left: {
    origin: "3.6px 11.25px",
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(1.22)", offset: 0.16 },
      { transform: "scale(1)", offset: 0.42, easing: EASE_OUT },
      { transform: "scale(1.14)", offset: 0.58 },
      { transform: "scale(1)" },
    ],
  },
  right: {
    origin: "12.4px 11.25px",
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(1.22)", offset: 0.16 },
      { transform: "scale(1)", offset: 0.42, easing: EASE_OUT },
      { transform: "scale(1.14)", offset: 0.58 },
      { transform: "scale(1)" },
    ],
  },
  band: {
    origin: "8px 7px",
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(0.92)", offset: 0.16 },
      { transform: "scaleY(1)", offset: 0.42, easing: EASE_OUT },
      { transform: "scaleY(0.95)", offset: 0.58 },
      { transform: "scaleY(1)" },
    ],
  },
}

function HeadphonesIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="band" d="M2.35 7a5.75 5.75 0 0 1 11.3 0" />
          <path data-part="left" d="M1.5 10.5c0.03-0.5 0.26-1.1 0.58-1.42c0.32-0.32 0.92-0.55 1.42-0.58h0.25c0.5 0.03 1.1 0.26 1.42 0.58c0.32 0.32 0.55 0.92 0.58 1.42v1.5c-0.03 0.5-0.26 1.1-0.58 1.42c-0.32 0.32-0.92 0.55-1.42 0.58h-0.25c-0.5-0.03-1.1-0.26-1.42-0.58c-0.32-0.32-0.55-0.92-0.58-1.42Z" {...SOLID} />
          <path data-part="right" d="M14.5 10.5c-0.03-0.5-0.26-1.1-0.58-1.42c-0.32-0.32-0.92-0.55-1.42-0.58h-0.25c-0.5 0.03-1.1 0.26-1.42 0.58c-0.32 0.32-0.55 0.92-0.58 1.42v1.5c0.03 0.5 0.26 1.1 0.58 1.42c0.32 0.32 0.92 0.55 1.42 0.58h0.25c0.5-0.03 1.1-0.26 1.42-0.58c0.32-0.32 0.55-0.92 0.58-1.42Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="band" d="M2.35 7a5.75 5.75 0 0 1 11.3 0" />
          <path data-part="left" d="M2.25 10.5c0-.7.55-1.25 1.25-1.25h.25c.7 0 1.25.55 1.25 1.25V12c0 .7-.55 1.25-1.25 1.25H3.5c-.7 0-1.25-.55-1.25-1.25Z" />
          <path data-part="right" d="M13.75 10.5c0-0.7-0.55-1.25-1.25-1.25h-0.25c-0.7 0-1.25 0.55-1.25 1.25v1.5c0 0.7 0.55 1.25 1.25 1.25h0.25c0.7 0 1.25-0.55 1.25-1.25Z" />
        </>
      )}
    </Icon>
  )
}

export { HeadphonesIcon }
