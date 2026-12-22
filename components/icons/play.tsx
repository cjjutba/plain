import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It leans into the start. */
const motion: IconMotion = {
  shape: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(1.4px, 0px)" },
      { transform: "none" },
    ],
  },
}

function PlayIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="shape" d="M3.75 4.57c0.05-0.67 0.48-1.48 1.06-1.8c0.58-0.32 1.5-0.25 2.09 0.07l5.38 3.43c0.51 0.37 0.96 1.11 0.96 1.73c0 0.63-0.45 1.36-0.95 1.73l-5.38 3.43c-0.59 0.31-1.51 0.39-2.09 0.07c-0.58-0.32-1.01-1.13-1.06-1.8Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="shape" d="M4.5 4.57A1.3 1.3 0 0 1 6.5 3.47L11.88 6.9A1.3 1.3 0 0 1 11.88 9.1L6.5 12.53A1.3 1.3 0 0 1 4.5 11.43Z" />
        </>
      )}
    </Icon>
  )
}

export { PlayIcon }
