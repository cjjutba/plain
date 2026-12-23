import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* A nod: the head dips and the shoulders follow. */
const motion: IconMotion = {
  head: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(1.2px)", offset: 0.3, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  body: {
    origin: "8px 13.9px",
    delay: 60,
    duration: 440,
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(0.82)", offset: 0.3, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
}

function UserIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="head" d="M8 1.25a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0 -7Z" {...SOLID} />
          <path data-part="body" d="M8 9.5c3.05 0 5.45 1.6 6.05 4.05.2.8-.4 1.45-1.15 1.45H3.0999999999999996c-.75 0-1.35-.65-1.15-1.45C2.55 11.1 4.95 9.5 8 9.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="head" d="M8 2a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0 -5.5Z" />
          <path data-part="body" d="M2.75 13.9c.5-2.25 2.55-3.65 5.25-3.65s4.75 1.4 5.25 3.65" />
        </>
      )}
    </Icon>
  )
}

export { UserIcon }
