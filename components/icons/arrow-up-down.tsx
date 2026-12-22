import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* One arrow goes up while the other goes down. */
const motion: IconMotion = {
  up: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.25px)" },
      { transform: "none" },
    ],
  },
  down: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, 1.25px)" },
      { transform: "none" },
    ],
  },
}

function ArrowUpDownIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="up" d="M4.75 13V3M2.25 5.5 4.75 3l2.5 2.5" strokeWidth={2} />
          <path data-part="down" d="M11.25 3v10M8.75 10.5l2.5 2.5 2.5-2.5" strokeWidth={2} />
        </>
      ) : (
        <>
          <path data-part="up" d="M4.75 13V3M2.25 5.5 4.75 3l2.5 2.5" />
          <path data-part="down" d="M11.25 3v10M8.75 10.5l2.5 2.5 2.5-2.5" />
        </>
      )}
    </Icon>
  )
}

export { ArrowUpDownIcon }
