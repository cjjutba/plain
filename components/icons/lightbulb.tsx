import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It flickers twice and swells as it comes on. */
const motion: IconMotion = {
  bulb: {
    origin: "8px 11px",
    duration: 600,
    frames: [
      { transform: "scale(1)", opacity: 1 },
      { transform: "scale(1)", opacity: 0.25, offset: 0.14 },
      { transform: "scale(1)", opacity: 1, offset: 0.26 },
      { transform: "scale(1)", opacity: 0.35, offset: 0.38, easing: EASE_OUT },
      { transform: "scale(1.1)", opacity: 1, offset: 0.62, easing: SPRING },
      { transform: "scale(1)", opacity: 1 },
    ],
  },
}

function LightbulbIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="bulb" d="M5.6 12a.6.6 0 0 1-.6-.6c0-.7-.3-1.2-.75-1.65a5.1 5.1 0 1 1 7.5 0c-.45.45-.75.95-.75 1.65a.6.6 0 0 1-.6.6Z" {...SOLID} />
          <path data-part="base" d="M6.5 14h3" />
        </>
      ) : (
        <>
          <path data-part="bulb" d="M5.75 11.25v-.4c0-.6-.35-1.1-.8-1.55a4.35 4.35 0 1 1 6.1 0c-.45.45-.8.95-.8 1.55v.4Z" />
          <path data-part="base" d="M6.5 13.9h3" />
        </>
      )}
    </Icon>
  )
}

export { LightbulbIcon }
