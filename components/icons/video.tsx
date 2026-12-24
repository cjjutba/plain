import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lens slides out to focus as the body gives, and both spring back. */
const motion: IconMotion = {
  lens: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.5px)", offset: 0.34, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  body: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-0.6px)", offset: 0.34, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function VideoIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="body" d="M3.8 2.75h4.2a2.9 2.9 0 0 1 2.9 2.9v4.7a2.9 2.9 0 0 1 -2.9 2.9h-4.2a2.9 2.9 0 0 1 -2.9 -2.9v-4.7a2.9 2.9 0 0 1 2.9 -2.9Z" {...SOLID} />
          <path data-part="lens" d="M11.9 6.5A0.4 0.4 0 0 1 12.06 6.18L13.98 4.74A0.7 0.7 0 0 1 15.1 5.3L15.1 10.7A0.7 0.7 0 0 1 13.98 11.26L12.06 9.82A0.4 0.4 0 0 1 11.9 9.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="body" d="M3.75 3.5h4.25a2.25 2.25 0 0 1 2.25 2.25v4.5a2.25 2.25 0 0 1 -2.25 2.25h-4.25a2.25 2.25 0 0 1 -2.25 -2.25v-4.5a2.25 2.25 0 0 1 2.25 -2.25Z" />
          <path data-part="lens" d="M10.25 6.7L13.5 4.82A0.6 0.6 0 0 1 14.4 5.34L14.4 10.66A0.6 0.6 0 0 1 13.5 11.18L10.25 9.3" />
        </>
      )}
    </Icon>
  )
}

export { VideoIcon }
