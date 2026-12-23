import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The roof is lifted off its columns and set down again. */
const motion: IconMotion = {
  roof: {
    frames: [
      { transform: "none" },
      { transform: "translateY(-1px)" },
      { transform: "translateY(0.3px)" },
      { transform: "none" },
    ],
  },
}

function LandmarkIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="roof" d="M7.4 1.18a1.3 1.3 0 0 1 1.2 0l5.7 2.9a.98.98 0 0 1-.44 1.85H2.14a.98.98 0 0 1-.44-1.85l5.7-2.9Z" {...SOLID} />
      ) : (
        <path data-part="roof" d="M7.72 1.97a.62.62 0 0 1 .56 0l5.35 2.73a.28.28 0 0 1-.13.53h-11a.28.28 0 0 1-.13-.53l5.35-2.73Z" />
      )}
      <path d="M3.75 7.75v3M8 7.75v3M12.25 7.75v3M2 13.75h12" strokeWidth={variant === "solid" ? 2.25 : undefined} />
    </Icon>
  )
}

export { LandmarkIcon }
