import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It is pulled out and pressed back in. */
const motion: IconMotion = {
  pin: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.6px)", offset: 0.28, easing: EASE_IN },
      { transform: "translateY(1px)", offset: 0.52, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  needle: {
    origin: "8px 14.25px",
    frames: [
      { transform: "translateY(0px) scaleY(1)", easing: EASE_OUT },
      { transform: "translateY(-1.6px) scaleY(1)", offset: 0.28, easing: EASE_IN },
      { transform: "translateY(0px) scaleY(0.55)", offset: 0.52, easing: SPRING },
      { transform: "translateY(0px) scaleY(1)" },
    ],
  },
}

function PinIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="pin" d="M5.9 1.5l4.13 0c0.24 0 0.58 0.06 0.78 0.16c0.2 0.11 0.44 0.36 0.55 0.58c0.11 0.21 0.16 0.56 0.13 0.79c-0.03 0.22-0.16 0.5-0.31 0.69l-0.44 0.54v1.79l1.58 1.37c0.42 0.44 0.67 1.07 0.67 1.58c0 0.29-0.18 0.7-0.37 0.88c-0.18 0.19-0.59 0.33-0.88 0.37h-7.5c-0.29-0.03-0.7-0.18-0.88-0.37c-0.18-0.18-0.37-0.59-0.37-0.88c0-0.5 0.24-1.13 0.66-1.57l1.59-1.38l0-1.79l-0.41-0.51c-0.15-0.19-0.31-0.5-0.34-0.72c-0.03-0.22 0.02-0.57 0.13-0.79c0.11-0.21 0.36-0.47 0.55-0.58c0.2-0.11 0.47-0.17 0.71-0.17Z" {...SOLID} />
          <path data-part="needle" d="M8 12v2.25" />
        </>
      ) : (
        <>
          <path data-part="pin" d="M5.9 2.25h4.2a.6.6 0 0 1 .5 1l-.6.75v2.4l1.85 1.6c.3.25.4.6.4 1a.5.5 0 0 1-.5.5h-7.5a.5.5 0 0 1-.5-.5c0-.4.1-.75.4-1L6 6.4V4l-.6-.75a.6.6 0 0 1 .5-1Z" />
          <path data-part="needle" d="M8 12v2.25" />
        </>
      )}
    </Icon>
  )
}

export { PinIcon }
