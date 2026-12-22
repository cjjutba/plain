import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The dots hop in turn. */
const motion: IconMotion = {
  one: {
    duration: 260,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.6px)" },
      { transform: "none" },
    ],
  },
  two: {
    delay: 70,
    duration: 260,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.6px)" },
      { transform: "none" },
    ],
  },
  three: {
    delay: 140,
    duration: 260,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.6px)" },
      { transform: "none" },
    ],
  },
}

function MoreIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="one" d="M3 6.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0 -3.2Z" {...SOLID} />
          <path data-part="two" d="M8 6.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0 -3.2Z" {...SOLID} />
          <path data-part="three" d="M13 6.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0 -3.2Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="one" d="M3 6.85a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0 -2.3Z" {...SOLID} />
          <path data-part="two" d="M8 6.85a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0 -2.3Z" {...SOLID} />
          <path data-part="three" d="M13 6.85a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0 -2.3Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { MoreIcon }
