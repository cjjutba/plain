import { EASE_IN, EASE_IN_OUT, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The cup is raised, tips to one side and comes back down onto its foot. */
const motion: IconMotion = {
  cup: {
    origin: "8px 10.75px",
    duration: 600,
    frames: [
      { transform: "translateY(0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translateY(-1.5px) rotate(-8deg)", offset: 0.3, easing: EASE_IN_OUT },
      { transform: "translateY(-1.5px) rotate(6deg)", offset: 0.58, easing: EASE_IN },
      { transform: "translateY(0px) rotate(0deg)", offset: 0.8, easing: EASE_OUT },
      { transform: "translateY(-0.3px) rotate(0deg)", offset: 0.9, easing: EASE_IN },
      { transform: "translateY(0px) rotate(0deg)" },
    ],
  },
}

function TrophyIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      <g data-part="cup">
        {variant === "solid" ? (
          <path d="M4.6 1.5h6.8c.4 0 .7.3.7.7v3.7a4.1 4.1 0 0 1-8.2 0V2.2c0-.4.3-.7.7-.7Z" {...SOLID} />
        ) : (
          <path d="M4.75 2.25h6.5V6a3.25 3.25 0 0 1-6.5 0Z" />
        )}
        <path d="M4.75 3.5H2.5v.75A2.35 2.35 0 0 0 4.8 6.6M11.25 3.5h2.25v.75a2.35 2.35 0 0 1-2.3 2.35M8 9.25v1.5" />
      </g>
      <path data-part="foot" d="M5.25 13.75h5.5" />
    </Icon>
  )
}

export { TrophyIcon }
