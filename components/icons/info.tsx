import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The dot hops off the stem. */
const motion: IconMotion = {
  dot: {
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.1px)" },
      { transform: "none" },
    ],
  },
  whole: {
    frames: [
      { transform: "none" },
      { transform: "scale(0.92)" },
      { transform: "none" },
    ],
  },
}

function InfoIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM8 4a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9ZM8 7c0.41 0 0.75 0.34 0.75 0.75v3.5c0 0.41-0.34 0.75-0.75 0.75c-0.41 0-0.75-0.34-0.75-0.75v-3.5c0-0.41 0.34-0.75 0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="ring" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <path data-part="dot" d="M8 4a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9Z" {...SOLID} />
          <path data-part="stem" d="M8 7.75v3.5" />
        </>
      )}
    </Icon>
  )
}

export { InfoIcon }
