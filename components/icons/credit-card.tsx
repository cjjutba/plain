import { EASE_IN_OUT, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The card is pulled back and swiped through. */
const motion: IconMotion = {
  card: {
    frames: [
      { transform: "translateX(0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translateX(-1.75px) rotate(-4deg)", offset: 0.26, easing: EASE_IN_OUT },
      { transform: "translateX(1.75px) rotate(3deg)", offset: 0.56, easing: SPRING },
      { transform: "translateX(0px) rotate(0deg)" },
    ],
  },
}

function CreditCardIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="card" d="M3.75 2.5h8.5a2.75 2.75 0 0 1 2.75 2.75v0.25a0.25 0.25 0 0 1 -0.25 0.25h-13.5a0.25 0.25 0 0 1 -0.25 -0.25v-0.25a2.75 2.75 0 0 1 2.75 -2.75Z" {...SOLID} />
          <path data-part="card" d="M1.25 7.25h13.5c0.14 0 0.25 0.11 0.25 0.25v3.25c0 1.52-1.23 2.75-2.75 2.75h-8.5c-1.52 0-2.75-1.23-2.75-2.75v-3.25c0-0.14 0.11-0.25 0.25-0.25ZM4.5 9.75c-0.41 0-0.75 0.34-0.75 0.75c0 0.41 0.34 0.75 0.75 0.75h2c0.41 0 0.75-0.34 0.75-0.75c0-0.41-0.34-0.75-0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="card" d="M4 3.25h8a2.25 2.25 0 0 1 2.25 2.25v5a2.25 2.25 0 0 1 -2.25 2.25h-8a2.25 2.25 0 0 1 -2.25 -2.25v-5a2.25 2.25 0 0 1 2.25 -2.25ZM1.75 6.75h12.5M4.75 10h1.75" />
        </>
      )}
    </Icon>
  )
}

export { CreditCardIcon }
