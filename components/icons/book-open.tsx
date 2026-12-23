import { EASE_IN_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The right page lifts, turns to the spine and falls open again. */
const motion: IconMotion = {
  page: {
    origin: "8px 13.25px",
    frames: [
      { transform: "skewY(0deg) scaleX(1)", easing: EASE_IN_OUT },
      { transform: "skewY(-14deg) scaleX(0.2)", offset: 0.42, easing: SPRING },
      { transform: "skewY(0deg) scaleX(1)" },
    ],
  },
}

function BookOpenIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="book" d="M2.5 2.5h2c1.35 0 2.4.4 3 1.15v9.7c0 .25-.25.35-.45.25-.65-.4-1.45-.6-2.4-.6H2.5A1.5 1.5 0 0 1 1 11.5V4a1.5 1.5 0 0 1 1.5-1.5Z" {...SOLID} />
          <path data-part="page" d="M13.5 2.5h-2c-1.35 0-2.4 0.4-3 1.15v9.7c0 0.25 0.25 0.35 0.45 0.25c0.65-0.4 1.45-0.6 2.4-0.6h2.15c0.83 0 1.5-0.67 1.5-1.5v-7.5c0-0.83-0.67-1.5-1.5-1.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="book" d="M8 4.9v8.35c-.75-.65-1.75-1-3-1H2.75a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h1.9C6.35 3.25 7.45 3.8 8 4.9" />
          <path data-part="page" d="M8 13.25c.75-.65 1.75-1 3-1h2.25a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1h-1.9c-.45 0-.85.04-1.2.12" />
        </>
      )}
    </Icon>
  )
}

export { BookOpenIcon }
