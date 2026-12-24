import { EASE_IN_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The dashes spin on by two and rock into place. */
const motion: IconMotion = {
  ring: {
    duration: 600,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_IN_OUT },
      { transform: "rotate(134deg)", offset: 0.55, easing: EASE_IN_OUT },
      { transform: "rotate(116deg)", offset: 0.8, easing: EASE_IN_OUT },
      { transform: "rotate(120deg)" },
    ],
  },
}

function CircleDashedIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="ring" d="M6.77 2.23A5.9 5.9 0 0 1 9.23 2.23M12.38 4.05A5.9 5.9 0 0 1 13.61 6.18M13.61 9.82A5.9 5.9 0 0 1 12.38 11.95M9.23 13.77A5.9 5.9 0 0 1 6.77 13.77M3.62 11.95A5.9 5.9 0 0 1 2.39 9.82M2.39 6.18A5.9 5.9 0 0 1 3.62 4.05" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="ring" d="M6.38 1.96A6.25 6.25 0 0 1 9.62 1.96M12.42 3.58A6.25 6.25 0 0 1 14.04 6.38M14.04 9.62A6.25 6.25 0 0 1 12.42 12.42M9.62 14.04A6.25 6.25 0 0 1 6.38 14.04M3.58 12.42A6.25 6.25 0 0 1 1.96 9.62M1.96 6.38A6.25 6.25 0 0 1 3.58 3.58" />
        </>
      )}
    </Icon>
  )
}

export { CircleDashedIcon }
