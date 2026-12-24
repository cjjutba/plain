import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It folds in a little and springs flat. */
const motion: IconMotion = {
  map: {
    frames: [
      { transform: "scaleX(1) skewY(0deg)", easing: EASE_OUT },
      { transform: "scaleX(0.8) skewY(-4deg)", offset: 0.34, easing: SPRING },
      { transform: "scaleX(1) skewY(0deg)" },
    ],
  },
}

function MapIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="map" d="M5 2v9.95l-2.45 1.1A1.1 1.1 0 0 1 1 12.05V5a2 2 0 0 1 1.25-1.87ZM6.25 1.95l3.5 1.4v10.7l-3.5-1.4ZM11 4.05l2.45-1.1A1.1 1.1 0 0 1 15 3.95V11a2 2 0 0 1-1.25 1.87L11 14Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="map" d="M5.75 2.5 2.7 3.75a1.5 1.5 0 0 0-.95 1.4v7.1a.75.75 0 0 0 1.03.7l2.97-1.2 4.5 1.75 3.05-1.25a1.5 1.5 0 0 0 .95-1.4v-7.1a.75.75 0 0 0-1.03-.7l-2.97 1.2ZM5.75 2.5v9.25M10.25 4.25v9.25" />
        </>
      )}
    </Icon>
  )
}

export { MapIcon }
