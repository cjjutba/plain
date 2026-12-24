import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It crouches, lifts off with the flame flaring, and lands again. */
const motion: IconMotion = {
  rocket: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-0.6px, 0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(1.75px, -1.75px)", offset: 0.5, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  flame: {
    origin: "5.5px 10.5px",
    frames: [
      { transform: "translate(0px, 0px) scale(1)", easing: EASE_OUT },
      { transform: "translate(-0.6px, 0.6px) scale(0.5)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(1.75px, -1.75px) scale(1.5)", offset: 0.5, easing: SPRING },
      { transform: "translate(0px, 0px) scale(1)" },
    ],
  },
}

function RocketIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="rocket" d="M8.52 11.38l-3.9-3.9c-0.2-0.2-0.27-0.51-0.18-0.78c0.59-1.61 1.71-3.01 3.25-3.88c1.52-0.85 3.6-1.31 6.05-1.32c0.41 0 0.75 0.34 0.75 0.75c-0.01 2.46-0.47 4.54-1.32 6.05c-0.87 1.54-2.27 2.66-3.88 3.25c-0.27 0.1-0.57 0.03-0.78-0.18ZM9.9 4.95a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0 -2.3Z" {...SOLID} />
          <path data-part="flame" d="M4.1 10c-1.2.55-1.75 1.75-1.75 3.65 1.9 0 3.1-.55 3.65-1.75" />
          <path data-part="rocket" d="M5.9 3.5c-.55.6-1 1.25-1.35 1.95-.3.55-.5 1.1-.65 1.65l-2.1-.45c-.6-.13-.85-.83-.47-1.3l1.1-1.4c.36-.45.9-.7 1.45-.7ZM12.5 10.1c-.6.55-1.25 1-1.95 1.35-.55.3-1.1.5-1.65.65l.45 2.1c.13.6.83.85 1.3.47l1.4-1.1c.45-.36.7-.9.7-1.45Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="rocket" d="M9.05 10.85 5.15 6.95C6.2 3.95 9 2.25 13.75 2.25c0 4.75-1.7 7.55-4.7 8.6Z" />
          <path data-part="rocket" d="M9.9 5.05a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0 -2.1Z" {...SOLID} />
          <path data-part="rocket" d="M6.1 4.6H4.55c-.5 0-.95.22-1.25.6L1.9 7l2.3.55M11.4 9.9v1.55c0 .5-.22.95-.6 1.25L9 14.1l-.55-2.3" />
          <path data-part="flame" d="M4.1 10c-1.2.55-1.75 1.75-1.75 3.65 1.9 0 3.1-.55 3.65-1.75" />
        </>
      )}
    </Icon>
  )
}

export { RocketIcon }
