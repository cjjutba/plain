import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The palette tips one way and the other, less each time. */
const motion: IconMotion = {
  palette: {
    duration: 600,
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-18deg)", offset: 0.22 },
      { transform: "rotate(12deg)", offset: 0.48 },
      { transform: "rotate(-7deg)", offset: 0.7 },
      { transform: "rotate(3deg)", offset: 0.86 },
      { transform: "rotate(0deg)" },
    ],
  },
}

function PaletteIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="palette" d="M8 1a7 7 0 0 0 0 14c1.5 0 2.45-1.05 2.45-2.35 0-1.2-.85-1.6-.85-2.35 0-.5.4-.85.95-.85h1.35c1.8 0 3.1-1.3 3.1-3.05C15 3.2 11.6 1 8 1ZM4.85 7.5a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2ZM5.85 4.1a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2ZM9.4 3.35a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0 -2.2Z" {...SOLID} />
      ) : (
        <g data-part="palette">
          <path d="M8 1.75a6.25 6.25 0 0 0 0 12.5c1.05 0 1.7-.7 1.7-1.6 0-1-.85-1.35-.85-2.35 0-.95.75-1.6 1.7-1.6h1.35c1.4 0 2.35-.95 2.35-2.3C14.25 3.75 11.3 1.75 8 1.75Z" />
          <path d="M4.85 7.6a1 1 0 1 0 0 2 1 1 0 0 0 0 -2Z" {...SOLID} />
          <path d="M5.85 4.2a1 1 0 1 0 0 2 1 1 0 0 0 0 -2Z" {...SOLID} />
          <path d="M9.4 3.45a1 1 0 1 0 0 2 1 1 0 0 0 0 -2Z" {...SOLID} />
        </g>
      )}
    </Icon>
  )
}

export { PaletteIcon }
