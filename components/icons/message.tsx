import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* Three dots, like someone typing. */
const motion: IconMotion = {
  one: {
    duration: 260,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.1px)" },
      { transform: "none" },
    ],
  },
  two: {
    delay: 70,
    duration: 260,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.1px)" },
      { transform: "none" },
    ],
  },
  three: {
    delay: 140,
    duration: 260,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.1px)" },
      { transform: "none" },
    ],
  },
  whole: {
    origin: "4.5px 13.5px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-7deg)" },
      { transform: "rotate(3deg)" },
      { transform: "rotate(0deg)" },
    ],
  },
}

function MessageIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M4.25 1.75h7.5c0.84 0.03 1.75 0.4 2.3 0.95c0.55 0.55 0.92 1.45 0.95 2.3v4c-0.03 0.84-0.4 1.75-0.95 2.3c-0.55 0.55-1.45 0.92-2.3 0.95h-2.88l-2.74 2.23c-0.36 0.22-1.01 0.35-1.39 0.17c-0.38-0.18-0.69-0.76-0.74-1.18v-1.24c-0.77-0.09-1.55-0.44-2.05-0.93c-0.55-0.55-0.92-1.45-0.95-2.3v-4c0.03-0.84 0.4-1.75 0.95-2.3c0.55-0.55 1.45-0.92 2.3-0.95ZM5.1 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8ZM8 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8ZM10.9 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="bubble" d="M4.25 2.5h7.5a2.5 2.5 0 0 1 2.5 2.5v4a2.5 2.5 0 0 1-2.5 2.5H8.6l-2.95 2.4a.55.55 0 0 1-.9-.43V11.5h-.5A2.5 2.5 0 0 1 1.75 9V5a2.5 2.5 0 0 1 2.5-2.5Z" />
          <path data-part="one" d="M5.1 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
          <path data-part="two" d="M8 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
          <path data-part="three" d="M10.9 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { MessageIcon }
