import { Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lines meet and part. */
const motion: IconMotion = {
  top: {
    frames: [
      { transform: "none" },
      { transform: "translate(0px, 1.4px)" },
      { transform: "none" },
    ],
  },
  bottom: {
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.4px)" },
      { transform: "none" },
    ],
  },
}

function MenuIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M2.5 5h11" strokeWidth={2.25} />
          <path data-part="bottom" d="M2.5 11h11" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="top" d="M2.5 5h11" />
          <path data-part="bottom" d="M2.5 11h11" />
        </>
      )}
    </Icon>
  )
}

export { MenuIcon }
