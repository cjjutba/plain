import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The question mark tilts its head. */
const motion: IconMotion = {
  mark: {
    origin: "8px 11px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-16deg)" },
      { transform: "rotate(7deg)" },
      { transform: "rotate(0deg)" },
    ],
  },
  whole: {
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-16deg)" },
      { transform: "rotate(7deg)" },
      { transform: "rotate(0deg)" },
    ],
  },
}

function CircleHelpIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="whole" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM5.5 5.95A2.5 2.5 0 1 1 8.78 8.32A0.05 0.05 0 0 0 8.75 8.37A0.75 0.75 0 0 1 7.25 8.37A1.55 1.55 0 0 1 8.31 6.9A1 1 0 1 0 7 5.95A0.75 0.75 0 0 1 5.5 5.95ZM8 10.15a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9Z" {...SOLID} />
      ) : (
        <>
          <path data-part="ring" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <path data-part="mark" d="M6.25 5.95A1.75 1.75 0 1 1 8.55 7.61A0.8 0.8 0 0 0 8 8.37" />
          <path data-part="mark" d="M8 10.15a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { CircleHelpIcon }
