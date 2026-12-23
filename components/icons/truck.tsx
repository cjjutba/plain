import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It rolls back, pulls away with the wheels a beat behind, and comes home. */
const motion: IconMotion = {
  load: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-0.75px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(1.75px)", offset: 0.48, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  wheels: {
    delay: 45,
    duration: 455,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-0.75px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(1.75px)", offset: 0.48, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function TruckIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="load" d="M2.75 2.75h4.75c1.1 0 2 0.9 2 2v4.5c0 1.05-0.82 1.91-1.84 1.99c-0.34-1.32-1.53-2.29-2.96-2.29c-1.34 0-2.48 0.86-2.89 2.07c-0.63-0.34-1.06-1-1.06-1.77v-4.5c0-1.1 0.9-2 2-2Z" {...SOLID} />
          <path data-part="load" d="M11 5.35h1.4c0.75 0 1.4 0.35 1.85 0.95l0.75 1.1c0.27 0.4 0.4 0.85 0.4 1.3v2.05c0 0.33-0.21 0.6-0.5 0.71c-0.26-1.43-1.5-2.51-3-2.51c-0.5 0-0.98 0.12-1.4 0.34v-3.44c0-0.28 0.22-0.5 0.5-0.5Z" {...SOLID} />
          <path data-part="wheels" d="M4.7 9.9a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0 -4.2ZM11.9 9.9a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0 -4.2Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="load" d="M2.25 10.9a1 1 0 0 1-.75-.97V5A1.5 1.5 0 0 1 3 3.5h4.75A1.5 1.5 0 0 1 9.25 5v5.9H7.7M9.25 6.25h2.6c.5 0 .95.24 1.23.65l1.15 1.7c.17.25.27.55.27.85v.75" />
          <path data-part="wheels" d="M4.7 10.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0 -3.2ZM11.9 10.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0 -3.2Z" />
        </>
      )}
    </Icon>
  )
}

export { TruckIcon }
