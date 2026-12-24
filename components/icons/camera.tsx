import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lens shuts and opens, and the body gives with the click. */
const motion: IconMotion = {
  body: {
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(0px)", offset: 0.24, easing: EASE_OUT },
      { transform: "translateY(0.7px)", offset: 0.42, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  lens: {
    origin: "8px 8.6px",
    frames: [
      { transform: "scale(1)", easing: EASE_IN },
      { transform: "scale(0.45)", offset: 0.3, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function CameraIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="body" d="M3.75 3.5h.7a.5.5 0 0 0 .42-.22l.55-.82A2.25 2.25 0 0 1 7.3 1.5h1.4a2.25 2.25 0 0 1 1.88.96l.55.82a.5.5 0 0 0 .42.22h.7A2.75 2.75 0 0 1 15 6.25v5A2.75 2.75 0 0 1 12.25 14h-8.5A2.75 2.75 0 0 1 1 11.25v-5A2.75 2.75 0 0 1 3.75 3.5ZM8 5.85a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5Z" {...SOLID} />
          <path data-part="lens" d="M8 7.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="body" d="M3.75 4.25h.9a1 1 0 0 0 .83-.45l.6-.9a1.5 1.5 0 0 1 1.25-.65h1.34a1.5 1.5 0 0 1 1.25.65l.6.9a1 1 0 0 0 .83.45h.9a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-8.5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z" />
          <path data-part="lens" d="M8 6.45a2.15 2.15 0 1 0 0 4.3 2.15 2.15 0 0 0 0-4.3Z" />
        </>
      )}
    </Icon>
  )
}

export { CameraIcon }
