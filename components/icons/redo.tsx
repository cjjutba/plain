import { EASE_IN_OUT, EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It winds back and takes a step on round the bend. */
const motion: IconMotion = {
  arrow: {
    origin: "6.5px 9.5px",
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(-12deg)", offset: 0.2, easing: EASE_IN_OUT },
      { transform: "rotate(24deg)", offset: 0.5, easing: SPRING },
      { transform: "rotate(0deg)" },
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
