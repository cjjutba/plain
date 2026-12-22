import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It takes one step back round the bend. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    origin: "9.5px 9.5px",
    frames: [
      { transform: "none" },
      { transform: "translate(-1px, 0px) rotate(-14deg)" },
      { transform: "none" },
    ],
  },
}

function UndoIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M2.5 5.75h7a3.75 3.75 0 0 1 0 7.5H5.75M5.75 2.5 2.5 5.75 5.75 9" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M2.5 5.75h7a3.75 3.75 0 0 1 0 7.5H5.75M5.75 2.5 2.5 5.75 5.75 9" />
        </>
      )}
    </Icon>
  )
}

export { UndoIcon }
