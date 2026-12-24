import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The eyes blink and the smile grows. The solid face nods. */
const motion: IconMotion = {
  eyes: {
    origin: "8px 6.25px",
    frames: [
      { transform: "none" },
      { transform: "scaleY(0.3)" },
      { transform: "none" },
    ],
  },
  smile: {
    origin: "8px 9.5px",
    frames: [
      { transform: "none" },
      { transform: "scale(1.18)" },
      { transform: "none" },
    ],
  },
  whole: {
    frames: [
      { transform: "none" },
      { transform: "translateY(0.9px)" },
      { transform: "translateY(-0.4px)" },
      { transform: "none" },
    ],
  },
}

function SmileIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="whole" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM5.75 5.35a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9ZM10.25 5.35a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9ZM5.72 9.27A2.85 2.85 0 0 0 10.28 9.27A0.75 0.75 0 0 1 11.47 10.17A4.35 4.35 0 0 1 4.53 10.17A0.75 0.75 0 0 1 5.72 9.27Z" {...SOLID} />
      ) : (
        <>
          <path data-part="ring" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <path data-part="smile" d="M5.12 9.72a3.6 3.6 0 0 0 5.75 0" />
          <path data-part="eyes" d="M5.75 5.35a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9ZM10.25 5.35a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { SmileIcon }
