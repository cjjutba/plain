import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It takes a knock, gives a little and stands firm. */
const motion: IconMotion = {
  shield: {
    frames: [
      { transform: "translateY(0px) scale(1)", easing: EASE_OUT },
      { transform: "translateY(0.8px) scale(0.88)", offset: 0.26, easing: SPRING },
      { transform: "translateY(0px) scale(1)" },
    ],
  },
}

function ShieldIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="shield" d="M7.19 1.25c0.48-0.15 1.13-0.15 1.62 0l3.65 1.35c0.42 0.17 0.87 0.51 1.12 0.86c0.25 0.35 0.41 0.89 0.42 1.35v2.7c-0.02 1.63-0.58 3.16-1.45 4.3c-0.87 1.15-2.14 2.09-3.48 2.72c-0.64 0.26-1.51 0.26-2.14 0c-1.34-0.64-2.61-1.58-3.48-2.72c-0.87-1.15-1.42-2.67-1.45-4.3l0-2.7c0.02-0.45 0.18-0.99 0.42-1.34c0.25-0.35 0.7-0.69 1.12-0.86Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="shield" d="M7.45 1.95a1.6 1.6 0 0 1 1.1 0l3.65 1.35a1.6 1.6 0 0 1 1.05 1.5v2.7c0 3-1.95 5.15-4.5 6.35a1.75 1.75 0 0 1-1.5 0C4.7 12.65 2.75 10.5 2.75 7.5V4.8a1.6 1.6 0 0 1 1.05-1.5Z" />
        </>
      )}
    </Icon>
  )
}

export { ShieldIcon }
