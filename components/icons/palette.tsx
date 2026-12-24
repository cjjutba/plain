import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The paints pop up one after another. The solid palette tilts. */
const motion: IconMotion = {
  one: {
    origin: "4.85px 8.6px",
    delay: 0,
    duration: 220,
    frames: [
      { transform: "none" },
      { transform: "scale(1.5)" },
      { transform: "none" },
    ],
  },
  two: {
    origin: "5.85px 5.2px",
    delay: 80,
    duration: 220,
    frames: [
      { transform: "none" },
      { transform: "scale(1.5)" },
      { transform: "none" },
    ],
  },
  three: {
    origin: "9.4px 4.45px",
    delay: 160,
    duration: 220,
    frames: [
      { transform: "none" },
      { transform: "scale(1.5)" },
      { transform: "none" },
    ],
  },
  whole: {
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-14deg)" },
      { transform: "rotate(6deg)" },
      { transform: "rotate(0deg)" },
    ],
  },
}

function PaletteIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="whole" d="M8 1a7 7 0 0 0 0 14c1.5 0 2.45-1.05 2.45-2.35 0-1.2-.85-1.6-.85-2.35 0-.5.4-.85.95-.85h1.35c1.8 0 3.1-1.3 3.1-3.05C15 3.2 11.6 1 8 1ZM4.85 7.5a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2ZM5.85 4.1a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2ZM9.4 3.35a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2Z" {...SOLID} />
      ) : (
        <>
          <path data-part="board" d="M8 1.75a6.25 6.25 0 0 0 0 12.5c1.05 0 1.7-.7 1.7-1.6 0-1-.85-1.35-.85-2.35 0-.95.75-1.6 1.7-1.6h1.35c1.4 0 2.35-.95 2.35-2.3C14.25 3.75 11.3 1.75 8 1.75Z" />
          <path data-part="one" d="M4.85 7.6a1 1 0 1 0 0 2 1 1 0 0 0 0 -2Z" {...SOLID} />
          <path data-part="two" d="M5.85 4.2a1 1 0 1 0 0 2 1 1 0 0 0 0 -2Z" {...SOLID} />
          <path data-part="three" d="M9.4 3.45a1 1 0 1 0 0 2 1 1 0 0 0 0 -2Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { PaletteIcon }
