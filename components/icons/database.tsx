import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lid lifts off the stack, the middle follows, and both drop back. */
const motion: IconMotion = {
  top: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.1px)", offset: 0.32, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  middle: {
    delay: 60,
    duration: 440,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-0.6px)", offset: 0.34, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function DatabaseIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M14 3.8c0 1.45-2.7 2.5-6 2.5S2 5.25 2 3.8s2.7-2.5 6-2.5 6 1.05 6 2.5Z" {...SOLID} />
          <path data-part="middle" d="M2 5.9c1.35.95 3.55 1.5 6 1.5s4.65-.55 6-1.5v2.2c0 1.45-2.7 2.5-6 2.5s-6-1.05-6-2.5Z" {...SOLID} />
          <path data-part="body" d="M2 10.2c1.35.95 3.55 1.5 6 1.5s4.65-.55 6-1.5v2c0 1.45-2.7 2.5-6 2.5s-6-1.05-6-2.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="top" d="M13.25 4c0 1.1-2.35 2-5.25 2s-5.25-.9-5.25-2S5.1 2 8 2s5.25.9 5.25 2Z" />
          <path data-part="body" d="M2.75 4v8c0 1.1 2.35 2 5.25 2s5.25-.9 5.25-2V4" />
          <path data-part="middle" d="M2.75 8c0 1.1 2.35 2 5.25 2s5.25-.9 5.25-2" />
        </>
      )}
    </Icon>
  )
}

export { DatabaseIcon }
