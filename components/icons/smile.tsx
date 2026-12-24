import { EASE_IN, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It laughs: the face bobs and rocks, less each time. */
const motion: IconMotion = {
  face: {
    duration: 600,
    frames: [
      { transform: "translateY(0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translateY(-1.25px) rotate(-12deg)", offset: 0.2, easing: EASE_IN },
      { transform: "translateY(0px) rotate(0deg)", offset: 0.38, easing: EASE_OUT },
      { transform: "translateY(-1px) rotate(9deg)", offset: 0.56, easing: EASE_IN },
      { transform: "translateY(0px) rotate(0deg)", offset: 0.72, easing: EASE_OUT },
      { transform: "translateY(-0.4px) rotate(-3deg)", offset: 0.86, easing: EASE_IN },
      { transform: "translateY(0px) rotate(0deg)" },
    ],
  },
}

function SmileIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="face" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM5.75 5.35a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9ZM10.25 5.35a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9ZM5.72 9.27A2.85 2.85 0 0 0 10.28 9.27A0.75 0.75 0 0 1 11.47 10.17A4.35 4.35 0 0 1 4.53 10.17A0.75 0.75 0 0 1 5.72 9.27Z" {...SOLID} />
      ) : (
        <>
          <path data-part="ring" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <g data-part="face">
            <path d="M5.12 9.72a3.6 3.6 0 0 0 5.75 0" />
            <path d="M5.75 5.35a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9ZM10.25 5.35a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9Z" {...SOLID} />
          </g>
        </>
      )}
    </Icon>
  )
}

export { SmileIcon }
