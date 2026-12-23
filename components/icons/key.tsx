import { EASE_IN_OUT, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It gets a grip, turns in the lock and springs back. */
const motion: IconMotion = {
  key: {
    origin: "5.4px 10.6px",
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(7deg)", offset: 0.18, easing: EASE_IN_OUT },
      { transform: "rotate(-24deg)", offset: 0.46, easing: SPRING },
      { transform: "rotate(0deg)" },
    ],
  },
}

function KeyIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="key" d="M1.5 10.6c0-2.15 1.75-3.9 3.9-3.9c0.76 0 1.47 0.22 2.07 0.59l5.41-5.41c0.34-0.34 0.9-0.34 1.24 0c0.34 0.34 0.34 0.9 0 1.24l-1.88 1.88l1.28 1.28c0.34 0.34 0.34 0.9 0 1.24c-0.34 0.34-0.9 0.34-1.24 0l-1.28-1.28l-2.29 2.29c0.38 0.6 0.59 1.31 0.59 2.07c0 2.15-1.75 3.9-3.9 3.9c-2.15 0-3.9-1.75-3.9-3.9ZM5.1 9.65a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0 -2.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="key" d="M5.4 7.45a3.15 3.15 0 1 0 0 6.3 3.15 3.15 0 0 0 0 -6.3ZM7.65 8.35 13.5 2.5M11 5l1.9 1.9" />
        </>
      )}
    </Icon>
  )
}

export { KeyIcon }
