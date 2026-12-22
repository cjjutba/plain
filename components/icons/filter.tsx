import { Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* Each line draws in, the widest first. */
const motion: IconMotion = {
  wide: {
    frames: [
      { transform: "none" },
      { transform: "scaleX(0.75)" },
      { transform: "none" },
    ],
  },
  mid: {
    delay: 50,
    duration: 350,
    frames: [
      { transform: "none" },
      { transform: "scaleX(0.6)" },
      { transform: "none" },
    ],
  },
  narrow: {
    delay: 100,
    duration: 300,
    frames: [
      { transform: "none" },
      { transform: "scaleX(0.4)" },
      { transform: "none" },
    ],
  },
}

function FilterIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="wide" d="M2.25 4h11.5" strokeWidth={2.25} />
          <path data-part="mid" d="M4.5 8h7" strokeWidth={2.25} />
          <path data-part="narrow" d="M6.75 12h2.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="wide" d="M2.25 4h11.5" />
          <path data-part="mid" d="M4.5 8h7" />
          <path data-part="narrow" d="M6.75 12h2.5" />
        </>
      )}
    </Icon>
  )
}

export { FilterIcon }
