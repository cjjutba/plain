import { EASE_IN_OUT, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The hand draws back, tips up from the wrist and springs home. */
const motion: IconMotion = {
  hand: {
    origin: "4.5px 14px",
    frames: [
      { transform: "translate(0px, 0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translate(0px, 0px) rotate(5deg)", offset: 0.18, easing: EASE_IN_OUT },
      { transform: "translate(0.6px, -1px) rotate(-9deg)", offset: 0.46, easing: SPRING },
      { transform: "translate(0px, 0px) rotate(0deg)" },
    ],
  },
}

function ThumbsUpIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="hand" d="M4.25 7.2c0-.13.03-.25.1-.36L7.3 1.6a.75.75 0 0 1 .65-.38A2.3 2.3 0 0 1 10.25 3.5v1.95h2.4a2.1 2.1 0 0 1 2.07 2.43l-.79 4.95A2.1 2.1 0 0 1 11.86 14.6H5a.75.75 0 0 1-.75-.75V7.2Z" {...SOLID} />
          <path d="M1.95 6.9c.6 0 1.1.5 1.1 1.1v5.5a1.1 1.1 0 0 1-2.2 0V8c0-.6.5-1.1 1.1-1.1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="hand" d="M5 7.2 7.95 1.97A1.55 1.55 0 0 1 9.5 3.52V6.2h3.15a1.35 1.35 0 0 1 1.33 1.56l-.79 4.95a1.35 1.35 0 0 1-1.33 1.14H5Z" />
          <path d="M2.25 7.65v5.75" />
        </>
      )}
    </Icon>
  )
}

export { ThumbsUpIcon }
