import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The two halves pull apart, the bar between them stretches, and they snap together. */
const motion: IconMotion = {
  far: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(1.1px, -1.1px)", offset: 0.34, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  near: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-1.1px, 1.1px)", offset: 0.34, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  bar: {
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(1.35)", offset: 0.34, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function LinkIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="far" d="M7 4.6l1.35-1.35a3.1 3.1 0 0 1 4.4 4.4L11.4 9" strokeWidth={2.1} />
          <path data-part="near" d="M9 11.4l-1.35 1.35a3.1 3.1 0 0 1-4.4-4.4L4.6 7" strokeWidth={2.1} />
          <path data-part="bar" d="M6.5 9.5l3-3" strokeWidth={2.1} />
        </>
      ) : (
        <>
          <path data-part="far" d="M7 4.6l1.35-1.35a3.1 3.1 0 0 1 4.4 4.4L11.4 9" />
          <path data-part="near" d="M9 11.4l-1.35 1.35a3.1 3.1 0 0 1-4.4-4.4L4.6 7" />
          <path data-part="bar" d="M6.5 9.5l3-3" />
        </>
      )}
    </Icon>
  )
}

export { LinkIcon }
