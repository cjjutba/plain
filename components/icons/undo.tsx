import { EASE_IN_OUT, EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It winds forward and takes a step back round the bend. */
const motion: IconMotion = {
  arrow: {
    origin: "9.5px 9.5px",
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(12deg)", offset: 0.2, easing: EASE_IN_OUT },
      { transform: "rotate(-24deg)", offset: 0.5, easing: SPRING },
      { transform: "rotate(0deg)" },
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
