import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The bell swings and the sound spreads. */
const motion: IconMotion = {
  bell: {
    origin: "8px 1.5px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(12deg)" },
      { transform: "rotate(-9deg)" },
      { transform: "rotate(5deg)" },
      { transform: "rotate(0deg)" },
    ],
  },
  waves: {
    frames: [
      { transform: "none" },
      { transform: "scale(1.12)", opacity: 0.4 },
      { transform: "none" },
    ],
  },
}

function BellRingIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="bell" d="M12.1 5.9c0 1.82 0.38 2.61 1 3.47c0.25 0.47 0.3 1.13 0.1 1.53c-0.2 0.4-0.78 0.75-1.31 0.8h-7.76c-0.53-0.06-1.11-0.4-1.31-0.8c-0.2-0.4-0.14-1.08 0.11-1.55c0.62-0.85 0.99-1.63 0.99-3.45c0-1.09 0.49-2.19 1.2-2.9c0.71-0.71 1.81-1.2 2.9-1.2c1.09 0 2.19 0.49 2.9 1.2c0.71 0.71 1.2 1.81 1.2 2.9Z" {...SOLID} />
          <path data-part="bell" d="M6.75 13.95c.75.55 1.75.55 2.5 0" />
          <path data-part="waves" d="M1.4 5.6c.15-1.35.7-2.5 1.6-3.45M14.6 5.6c-.15-1.35-.7-2.5-1.6-3.45" />
        </>
      ) : (
        <>
          <path data-part="bell" d="M8 2.4a3.5 3.5 0 0 0-3.5 3.5c0 1.95-.45 2.9-1.1 3.8-.4.6 0 1.4.72 1.4h7.76c.72 0 1.12-.8.72-1.4-.65-.9-1.1-1.85-1.1-3.8A3.5 3.5 0 0 0 8 2.4Z" />
          <path data-part="bell" d="M6.75 13.85c.75.55 1.75.55 2.5 0" />
          <path data-part="waves" d="M1.4 5.6c.15-1.35.7-2.5 1.6-3.45M14.6 5.6c-.15-1.35-.7-2.5-1.6-3.45" />
        </>
      )}
    </Icon>
  )
}

export { BellRingIcon }
