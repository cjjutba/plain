import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The plane draws back, flies off out of sight and comes in again from behind. */
const motion: IconMotion = {
  plane: {
    duration: 600,
    frames: [
      { transform: "translate(0px, 0px)", opacity: 1, easing: EASE_OUT },
      { transform: "translate(-0.9px, 0.9px)", opacity: 1, offset: 0.16, easing: EASE_IN },
      { transform: "translate(4.5px, -4.5px)", opacity: 0, offset: 0.44 },
      { transform: "translate(-3.5px, 3.5px)", opacity: 0, offset: 0.44, easing: SPRING },
      { transform: "translate(0px, 0px)", opacity: 1 },
    ],
  },
}

function SendIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="plane" d="M12.25 1.77c0.5-0.11 1.25 0.01 1.61 0.37c0.36 0.36 0.48 1.12 0.36 1.62l-3.19 8.85c-0.11 0.25-0.33 0.55-0.53 0.71c-0.2 0.15-0.56 0.29-0.83 0.3c-0.27 0.02-0.64-0.07-0.86-0.2c-0.22-0.13-0.48-0.41-0.62-0.64l-1.37-2.72l3.22-3.22c0.24-0.24 0.24-0.64 0-0.88c-0.24-0.24-0.64-0.24-0.88 0l-3.22 3.22l-2.72-1.36c-0.23-0.14-0.51-0.39-0.63-0.61c-0.13-0.22-0.21-0.59-0.2-0.86c0.02-0.27 0.15-0.62 0.3-0.83c0.15-0.2 0.47-0.42 0.71-0.53Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="plane" d="M12.5 2.48A0.8 0.8 0 0 1 13.52 3.5L10.33 12.34A0.8 0.8 0 0 1 8.87 12.43L7.22 9.14A0.8 0.8 0 0 0 6.86 8.78L3.57 7.13A0.8 0.8 0 0 1 3.66 5.67ZM7.1 8.9l2.4-2.4" />
        </>
      )}
    </Icon>
  )
}

export { SendIcon }
