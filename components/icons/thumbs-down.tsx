import { EASE_IN_OUT, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The hand draws back, tips down from the wrist and springs home. */
const motion: IconMotion = {
  hand: {
    origin: "11.5px 2px",
    frames: [
      { transform: "translate(0px, 0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translate(0px, 0px) rotate(5deg)", offset: 0.18, easing: EASE_IN_OUT },
      { transform: "translate(-0.6px, 1px) rotate(-9deg)", offset: 0.46, easing: SPRING },
      { transform: "translate(0px, 0px) rotate(0deg)" },
    ],
  },
}

function ThumbsDownIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="hand" d="M11.75 8.8c0 .13-.03.25-.1.36L8.7 14.4a.75.75 0 0 1-.65.38 2.3 2.3 0 0 1-2.3-2.28v-1.95h-2.4a2.1 2.1 0 0 1-2.07-2.43l.79-4.95A2.1 2.1 0 0 1 4.14 1.4H11c.41 0 .75.34.75.75V8.8Z" {...SOLID} />
          <path d="M14.05 9.1c-.6 0-1.1-.5-1.1-1.1V2.5a1.1 1.1 0 0 1 2.2 0V8c0 .6-.5 1.1-1.1 1.1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="hand" d="M11 8.8 8.05 14.03A1.55 1.55 0 0 1 6.5 12.48V9.8H3.35a1.35 1.35 0 0 1-1.33-1.56l.79-4.95a1.35 1.35 0 0 1 1.33-1.14H11Z" />
          <path d="M13.75 8.35V2.6" />
        </>
      )}
    </Icon>
  )
}

export { ThumbsDownIcon }
