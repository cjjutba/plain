import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The two rows slip past each other and spring back, like something being moved. */
const motion: IconMotion = {
  left: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.25px)", offset: 0.32, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  right: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(1.25px)", offset: 0.32, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function GripVerticalIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="left" d="M5.75 2.05a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0 -2.9ZM5.75 6.55a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0 -2.9ZM5.75 11.05a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0 -2.9Z" {...SOLID} />
          <path data-part="right" d="M10.25 2.05a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0 -2.9ZM10.25 6.55a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0 -2.9ZM10.25 11.05a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0 -2.9Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="left" d="M5.75 2.4a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2ZM5.75 6.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2ZM5.75 11.4a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2Z" {...SOLID} />
          <path data-part="right" d="M10.25 2.4a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2ZM10.25 6.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2ZM10.25 11.4a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { GripVerticalIcon }
