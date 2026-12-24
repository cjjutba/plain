import { Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The brackets part around the slash. */
const motion: IconMotion = {
  left: {
    frames: [
      { transform: "none" },
      { transform: "translateX(-1px)" },
      { transform: "none" },
    ],
  },
  right: {
    frames: [
      { transform: "none" },
      { transform: "translateX(1px)" },
      { transform: "none" },
    ],
  },
}

function CodeIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="left" d="M4.35 5.1 1.7 8 4.35 10.9" strokeWidth={2.1} />
          <path data-part="slash" d="M9.1 3l-2.2 10" strokeWidth={2.1} />
          <path data-part="right" d="M11.65 5.1 14.3 8l-2.65 2.9" strokeWidth={2.1} />
        </>
      ) : (
        <>
          <path data-part="left" d="M4.75 4.75 1.5 8l3.25 3.25" />
          <path data-part="slash" d="M9.25 2.75l-2.5 10.5" />
          <path data-part="right" d="M11.25 4.75 14.5 8l-3.25 3.25" />
        </>
      )}
    </Icon>
  )
}

export { CodeIcon }
