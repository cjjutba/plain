import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It lifts, drops into place and gives a little as it lands. */
const motion: IconMotion = {
  ribbon: {
    origin: "8px 13.5px",
    frames: [
      { transform: "translateY(0px) scaleY(1)", easing: EASE_OUT },
      { transform: "translateY(-2px) scaleY(1)", offset: 0.3, easing: EASE_IN },
      { transform: "translateY(0px) scaleY(0.9)", offset: 0.56, easing: SPRING },
      { transform: "translateY(0px) scaleY(1)" },
    ],
  },
}

function BookmarkIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="ribbon" d="M3 4.25c0.03-0.71 0.35-1.49 0.81-1.94c0.46-0.46 1.24-0.77 1.94-0.81h4.5c0.71 0.03 1.49 0.35 1.94 0.81c0.46 0.46 0.77 1.24 0.81 1.94v8.7c-0.07 0.51-0.41 1.12-0.79 1.32c-0.38 0.2-1.08 0.14-1.54-0.11l-2.67-1.89l-2.67 1.89c-0.41 0.22-1.12 0.32-1.54 0.1c-0.41-0.22-0.74-0.85-0.8-1.32Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="ribbon" d="M3.75 4.25a2 2 0 0 1 2-2h4.5a2 2 0 0 1 2 2v8.7c0 .6-.66.95-1.15.6L8 11.35l-3.1 2.2a.73.73 0 0 1-1.15-.6Z" />
        </>
      )}
    </Icon>
  )
}

export { BookmarkIcon }
