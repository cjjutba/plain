import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It drops onto its spot. */
const motion: IconMotion = {
  pin: {
    frames: [
      { transform: "none" },
      { transform: "translateY(-1.5px)" },
      { transform: "translateY(0.5px)" },
      { transform: "none" },
    ],
  },
  dot: {
    frames: [
      { transform: "none" },
      { transform: "translateY(-1.5px) scale(0.8)" },
      { transform: "translateY(0.5px) scale(1.1)" },
      { transform: "none" },
    ],
  },
}

function MapPinIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="pin" d="M8 1.25a5.4 5.4 0 0 0-5.4 5.4c0 3.05 2.7 5.9 4.45 7.65a1.35 1.35 0 0 0 1.9 0c1.75-1.75 4.45-4.6 4.45-7.65A5.4 5.4 0 0 0 8 1.25Zm0 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8Z" {...SOLID} />
      ) : (
        <>
          <path data-part="pin" d="M8 2a4.65 4.65 0 0 0-4.65 4.65c0 2.7 2.45 5.35 4.25 7.1a.6.6 0 0 0 .8 0c1.8-1.75 4.25-4.4 4.25-7.1A4.65 4.65 0 0 0 8 2Z" />
          <path data-part="dot" d="M8 5.3a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7Z" />
        </>
      )}
    </Icon>
  )
}

export { MapPinIcon }
