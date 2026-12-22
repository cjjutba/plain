import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The bell swings from its top and the clapper trails behind it. */
const motion: IconMotion = {
  body: {
    origin: "8px 1.5px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(11deg)" },
      { transform: "rotate(-8deg)" },
      { transform: "rotate(4deg)" },
      { transform: "rotate(0deg)" },
    ],
  },
  clapper: {
    origin: "8px 1.5px",
    delay: 40,
    duration: 360,
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(15deg)" },
      { transform: "rotate(-11deg)" },
      { transform: "rotate(5deg)" },
      { transform: "rotate(0deg)" },
    ],
  },
}

function BellIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="body" d="M8 1.25a4.5 4.5 0 0 0-4.5 4.5c0 1.93-.43 2.77-1.05 3.7C1.73 10.53 2.5 12 3.8 12h8.4c1.3 0 2.07-1.47 1.35-2.55-.62-.93-1.05-1.77-1.05-3.7A4.5 4.5 0 0 0 8 1.25Z" {...SOLID} />
          <path data-part="clapper" d="M6.75 13.85c.75.55 1.75.55 2.5 0" />
        </>
      ) : (
        <>
          <path data-part="body" d="M8 2a3.75 3.75 0 0 0-3.75 3.75c0 2.1-.5 3.1-1.17 4.1-.4.6 0 1.4.72 1.4h8.4c.72 0 1.12-.8.72-1.4-.67-1-1.17-2-1.17-4.1A3.75 3.75 0 0 0 8 2Z" />
          <path data-part="clapper" d="M6.75 13.85c.75.55 1.75.55 2.5 0" />
        </>
      )}
    </Icon>
  )
}

export { BellIcon }
