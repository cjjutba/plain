import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It takes one step on round the bend. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    origin: "6.5px 9.5px",
    frames: [
      { transform: "none" },
      { transform: "translate(1px, 0px) rotate(14deg)" },
      { transform: "none" },
    ],
  },
}

function RedoIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M13.5 5.75h-7c-2.07 0-3.75 1.68-3.75 3.75c0 2.07 1.68 3.75 3.75 3.75h3.75M10.25 2.5l3.25 3.25l-3.25 3.25" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M13.5 5.75h-7c-2.07 0-3.75 1.68-3.75 3.75c0 2.07 1.68 3.75 3.75 3.75h3.75M10.25 2.5l3.25 3.25l-3.25 3.25" />
        </>
      )}
    </Icon>
  )
}

export { RedoIcon }
