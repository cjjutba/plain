import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It swings from its handle and dies down. */
const motion: IconMotion = {
  bag: {
    origin: "8px 2px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-10deg)", offset: 0.18 },
      { transform: "rotate(8deg)", offset: 0.4 },
      { transform: "rotate(-5deg)", offset: 0.62 },
      { transform: "rotate(2deg)", offset: 0.82 },
      { transform: "rotate(0deg)" },
    ],
  },
}

function ShoppingBagIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="bag" d="M5.5 4.1a2.5 2.5 0 0 1 5 0" />
          <path data-part="bag" d="M4.3 5h7.4a2 2 0 0 1 1.99 1.79l.55 5.2A2.75 2.75 0 0 1 11.5 15h-7a2.75 2.75 0 0 1-2.74-3.01l.55-5.2A2 2 0 0 1 4.3 5ZM5.5 7a0.75 0.75 0 1 0 0 1.5 0.75 0.75 0 0 0 0-1.5ZM10.5 7a0.75 0.75 0 1 0 0 1.5 0.75 0.75 0 0 0 0-1.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="bag" d="M4.4 5h7.2a1.5 1.5 0 0 1 1.49 1.33l.6 5.45a2.2 2.2 0 0 1-2.19 2.45h-7a2.2 2.2 0 0 1-2.19-2.45l.6-5.45A1.5 1.5 0 0 1 4.4 5ZM5.5 7.5V4.25a2.5 2.5 0 0 1 5 0V7.5" />
        </>
      )}
    </Icon>
  )
}

export { ShoppingBagIcon }
