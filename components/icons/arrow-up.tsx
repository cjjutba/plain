import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It leans the way it points and comes back. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.5px)" },
      { transform: "none" },
    ],
  },
}

function ArrowUpIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M8 13.25V2.75M3.75 7 8 2.75 12.25 7" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M8 13.25V2.75M3.75 7 8 2.75 12.25 7" />
        </>
      )}
    </Icon>
  )
}

export { ArrowUpIcon }
