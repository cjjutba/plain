import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It is pulled back, rolls off and comes home. */
const motion: IconMotion = {
  cart: {
    origin: "8px 13px",
    frames: [
      { transform: "translateX(0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translateX(-0.8px) rotate(-4deg)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(1.75px) rotate(3deg)", offset: 0.48, easing: SPRING },
      { transform: "translateX(0px) rotate(0deg)" },
    ],
  },
  wheels: {
    delay: 45,
    duration: 455,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-0.8px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(1.75px)", offset: 0.48, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function ShoppingCartIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="cart" d="M1.5 1.25h1.3a1.75 1.75 0 0 1 1.7 1.4l.19.95h9.01a1.2 1.2 0 0 1 1.17 1.5l-.9 3.95a2.25 2.25 0 0 1-2.17 1.7H6.35a2.25 2.25 0 0 1-2.2-1.8L3.05 2.95a.25.25 0 0 0-.25-.2H1.5a.75.75 0 0 1 0-1.5Z" {...SOLID} />
          <path data-part="wheels" d="M6.25 12.05a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6ZM11.6 12.05a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="cart" d="M1.5 2h1.1a1 1 0 0 1 .98.8l1.2 6.1a1.5 1.5 0 0 0 1.47 1.2h5.4a1.5 1.5 0 0 0 1.46-1.15l.95-3.95a.6.6 0 0 0-.58-.75H3.9" />
          <path data-part="wheels" d="M6.25 11.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM11.4 11.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { ShoppingCartIcon }
