import { EASE_IN, EASE_IN_OUT, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The cap is thrown up and lands, and the tassel swings on after it. */
const motion: IconMotion = {
  hat: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.75px)", offset: 0.36, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.68, easing: EASE_OUT },
      { transform: "translateY(-0.4px)", offset: 0.84, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  tassel: {
    origin: "14px 6.25px",
    duration: 600,
    easing: EASE_IN_OUT,
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-24deg)", offset: 0.28 },
      { transform: "rotate(16deg)", offset: 0.56 },
      { transform: "rotate(-7deg)", offset: 0.8 },
      { transform: "rotate(0deg)" },
    ],
  },
}

function GraduationCapIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      <g data-part="hat">
        {variant === "solid" ? (
          <path d="M7.35 2.65a1.6 1.6 0 0 1 1.3 0l5.6 2.65c.75.35.75 1.25 0 1.6l-5.6 2.65a1.6 1.6 0 0 1-1.3 0L1.75 6.9c-.75-.35-.75-1.25 0-1.6Z" {...SOLID} />
        ) : (
          <path d="M7.6 3.05a.95.95 0 0 1 .8 0L14 6.1 8.4 8.75a.95.95 0 0 1-.8 0L2 6.1Z" />
        )}
        <path d="M4 9.5v2c0 .9 1.8 1.75 4 1.75s4-.85 4-1.75v-2" />
        <path data-part="tassel" d="M14 6.25v4.25" />
      </g>
    </Icon>
  )
}

export { GraduationCapIcon }
