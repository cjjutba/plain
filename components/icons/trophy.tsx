import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The cup is lifted off its foot and put back. */
const motion: IconMotion = {
  cup: {
    frames: [
      { transform: "none" },
      { transform: "translateY(-1px)" },
      { transform: "translateY(0.25px)" },
      { transform: "none" },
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
