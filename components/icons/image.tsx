import { EASE_IN, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The sun dips towards the hill and springs back up. */
const motion: IconMotion = {
  sun: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_IN },
      { transform: "translateY(1.75px)", offset: 0.34, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function ImageIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="frame" d="M4.75 1.75h6.5a3 3 0 0 1 3 3v4.1l-1.6-1.6a2 2 0 0 0-2.85 0l-4.6 4.65-.55-.55a1.5 1.5 0 0 0-2.1 0l-.8.8V4.75a3 3 0 0 1 3-3ZM5.75 4a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5Z" {...SOLID} />
          <path data-part="ground" d="m2.3 13 1.3-1.15 1.6 1.65 5.65-5.7c.15-.15.3-.15.45 0l2.95 2.95v.5a3 3 0 0 1-3 3h-6.5A3 3 0 0 1 2.3 13Z" {...SOLID} />
          <path data-part="sun" d="M5.75 4.95a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="frame" d="M4.75 2.5h6.5a2.25 2.25 0 0 1 2.25 2.25v6.5a2.25 2.25 0 0 1-2.25 2.25h-6.5a2.25 2.25 0 0 1-2.25-2.25v-6.5A2.25 2.25 0 0 1 4.75 2.5Z" />
          <path data-part="ground" d="m5 13.25 4.85-4.9a1 1 0 0 1 1.4 0l2.1 2.1" />
          <path data-part="sun" d="M5.75 4.65a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { ImageIcon }
