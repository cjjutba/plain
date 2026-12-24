import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The print is lifted off and stamped on the front again, and the shirt gives. */
const motion: IconMotion = {
  shirt: {
    frames: [
      { transform: "scale(1)" },
      { transform: "scale(1)", offset: 0.5, easing: EASE_OUT },
      { transform: "scale(0.94)", offset: 0.62, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
  print: {
    origin: "8px 9px",
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(1.6)", offset: 0.34, easing: EASE_IN },
      { transform: "scale(0.7)", offset: 0.56, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function ShirtIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="shirt" d="M5.4 1.5a.75.75 0 0 1 .72.52 1.97 1.97 0 0 0 3.76 0 .75.75 0 0 1 1.07-.43l3.3 1.76a1.75 1.75 0 0 1 .78 2.27l-.85 1.93a1.65 1.65 0 0 1-1.93.93V12a2.5 2.5 0 0 1-2.5 2.5h-3.5a2.5 2.5 0 0 1-2.5-2.5V8.48a1.65 1.65 0 0 1-1.93-.93L.97 5.62a1.75 1.75 0 0 1 .78-2.27l3.3-1.76a.75.75 0 0 1 .35-.09ZM8 7.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z" {...SOLID} />
      ) : (
        <g data-part="shirt">
          <path d="M5.4 2.25 2.1 4.01a1 1 0 0 0-.45 1.3l.86 1.94a.9.9 0 0 0 1.19.46l.8-.36V12a1.75 1.75 0 0 0 1.75 1.75h3.5A1.75 1.75 0 0 0 11.5 12V7.35l.8.36a.9.9 0 0 0 1.19-.46l.86-1.94a1 1 0 0 0-.45-1.3l-3.3-1.76a2.72 2.72 0 0 1-5.2 0Z" />
          <path data-part="print" d="M8 7.95a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1Z" {...SOLID} />
        </g>
      )}
    </Icon>
  )
}

export { ShirtIcon }
