import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The brackets part, the slash leans further over, and they spring back. */
const motion: IconMotion = {
  left: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-1.5px)", offset: 0.34, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  slash: {
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(10deg)", offset: 0.34, easing: SPRING },
      { transform: "rotate(0deg)" },
    ],
  },
  right: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.5px)", offset: 0.34, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function CodeIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="left" d="M4.35 5.1 1.7 8 4.35 10.9" strokeWidth={2.1} />
          <path data-part="slash" d="M9.1 3l-2.2 10" strokeWidth={2.1} />
          <path data-part="right" d="M11.65 5.1 14.3 8l-2.65 2.9" strokeWidth={2.1} />
        </>
      ) : (
        <>
          <path data-part="left" d="M4.75 4.75 1.5 8l3.25 3.25" />
          <path data-part="slash" d="M9.25 2.75l-2.5 10.5" />
          <path data-part="right" d="M11.25 4.75 14.5 8l-3.25 3.25" />
        </>
      )}
    </Icon>
  )
}

export { CodeIcon }
