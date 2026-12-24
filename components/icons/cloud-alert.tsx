import { EASE_IN, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The cloud drifts from side to side and the mark jumps. */
const motion: IconMotion = {
  cloud: {
    frames: [
      { transform: "translateX(0px)" },
      { transform: "translateX(-1.1px)", offset: 0.28 },
      { transform: "translateX(0.8px)", offset: 0.6 },
      { transform: "translateX(-0.3px)", offset: 0.84 },
      { transform: "translateX(0px)" },
    ],
  },
  mark: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.1px)", offset: 0.3, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.58, easing: EASE_OUT },
      { transform: "translateY(-0.4px)", offset: 0.78, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
}

function CloudAlertIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="cloud" d="M4.45 13.25c-0.91-0.03-1.88-0.4-2.5-0.96c-0.62-0.56-1.11-1.49-1.2-2.39c-0.08-0.9 0.22-1.9 0.73-2.57c0.51-0.67 1.09-1.02 1.81-1.27c0.31-0.9 0.75-1.66 1.54-2.32c0.79-0.66 1.92-1.11 3.02-1.14c1.09-0.03 2.25 0.35 3.08 0.96c0.83 0.61 1.35 1.37 1.7 2.27c0.71 0.29 1.31 0.67 1.8 1.35c0.49 0.68 0.78 1.67 0.71 2.56c-0.07 0.89-0.53 1.82-1.12 2.41c-0.59 0.59-1.58 1.02-2.47 1.11l-1.8 0v-4.51c0-0.97-0.78-1.75-1.75-1.75c-0.97 0-1.75 0.78-1.75 1.75l0 4.5Z" {...SOLID} />
          <path data-part="mark" d="M8 9v2" />
          <path data-part="mark" d="M8 12.5a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="cloud" d="M5 12.5h-.55a2.95 2.95 0 0 1-.55-5.85 4.2 4.2 0 0 1 8.15-.25 3.1 3.1 0 0 1-.5 6.1H11" />
          <path data-part="mark" d="M8 8.5v2.4" />
          <path data-part="mark" d="M8 12.5a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { CloudAlertIcon }
