import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It sinks into the ground and springs back up to its full height. */
const motion: IconMotion = {
  building: {
    origin: "8px 14.25px",
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(0.84)", offset: 0.32, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
}

function BuildingIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="building" d="M5.25 1h5.5a3 3 0 0 1 3 3v9.5h.75a.75.75 0 0 1 0 1.5H9.6v-2.2a1.6 1.6 0 0 0-3.2 0V15H1.5a.75.75 0 0 1 0-1.5h.75V4a3 3 0 0 1 3-3ZM6.1 4a1 1 0 1 0 0 2 1 1 0 0 0 0 -2ZM9.9 4a1 1 0 1 0 0 2 1 1 0 0 0 0 -2ZM6.1 7.1a1 1 0 1 0 0 2 1 1 0 0 0 0 -2ZM9.9 7.1a1 1 0 1 0 0 2 1 1 0 0 0 0 -2Z" {...SOLID} />
      ) : (
        <g data-part="building">
          <path d="M3 14.25V4a2.25 2.25 0 0 1 2.25-2.25h5.5A2.25 2.25 0 0 1 13 4v10.25M1.5 14.25h13" />
          <path d="M6.4 14.25v-1.4a1.6 1.6 0 0 1 3.2 0v1.4" />
          <path d="M6.1 4.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
          <path d="M9.9 4.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
          <path d="M6.1 7.2a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
          <path d="M9.9 7.2a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
        </g>
      )}
    </Icon>
  )
}

export { BuildingIcon }
