import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The cloth waves from the pole and dies down. */
const motion: IconMotion = {
  cloth: {
    origin: "3px 6px",
    duration: 600,
    frames: [
      { transform: "skewY(0deg)" },
      { transform: "skewY(10deg)", offset: 0.18 },
      { transform: "skewY(-9deg)", offset: 0.42 },
      { transform: "skewY(6deg)", offset: 0.64 },
      { transform: "skewY(-2.5deg)", offset: 0.84 },
      { transform: "skewY(0deg)" },
    ],
  },
}

function FlagIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="pole" d="M2.75 1.75v12.5" />
          <path data-part="cloth" d="M4.5 2.55c0-.3.2-.55.5-.65 1.3-.4 2.5-.2 3.7.45 1.4.75 2.85.75 4.4-.05.8-.4 1.65.1 1.65.95v5.8c0 .55-.3 1.05-.8 1.3-1.9 1-3.75.95-5.65-.05-1-.55-1.95-.7-2.95-.45-.45.1-.85-.2-.85-.65Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="pole" d="M3 1.75v12.5" />
          <path data-part="cloth" d="M3 3.1c1.7-.95 3.4-.95 5.1 0s3.4.95 5.1 0c.35-.2.8.05.8.45V9c0 .3-.15.55-.4.7-1.8 1-3.6.95-5.5 0-1.7-.95-3.4-.95-5.1 0" />
        </>
      )}
    </Icon>
  )
}

export { FlagIcon }
