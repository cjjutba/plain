import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The centre beats once. */
const motion: IconMotion = {
  dot: {
    frames: [
      { transform: "none" },
      { transform: "scale(0.55)" },
      { transform: "scale(1.15)" },
      { transform: "none" },
    ],
  },
}

function CircleDotIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="ring" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM8 3.75a4.25 4.25 0 1 0 0 8.5 4.25 4.25 0 0 0 0 -8.5Z" {...SOLID} />
          <path data-part="dot" d="M8 5.25a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0 -5.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="ring" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <path data-part="dot" d="M8 5.9a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0 -4.2Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { CircleDotIcon }
