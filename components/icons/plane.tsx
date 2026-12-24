import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It draws back, takes off and glides home. */
const motion: IconMotion = {
  plane: {
    duration: 560,
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-0.9px, 0.9px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(1.75px, -1.75px)", offset: 0.5, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function PlaneIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <g data-part="plane">
            <path transform="rotate(45 8 8) translate(0 -1.13)" d="M8 .9c1.15 0 2 1.2 2 2.6v2.35l4.25 2.7c.46.3.75.8.75 1.35v.6c0 .5-.48.86-.95.72L10 10.1v1.55l1.2.95c.2.15.3.37.3.6v1.05c0 .5-.47.86-.95.73L8 14.3l-2.55.68a.75.75 0 0 1-.95-.73V13.2c0-.23.1-.45.3-.6L6 11.65V10.1l-4.05 1.12A.75.75 0 0 1 1 10.5v-.6c0-.55.29-1.05.75-1.35L6 5.85V3.5C6 2.1 6.85.9 8 .9Z" {...SOLID} />
          </g>
        </>
      ) : (
        <>
          <g data-part="plane">
            <path transform="rotate(45 8 8) translate(0 -1.13)" d="M8 1.65c.75 0 1.25.95 1.25 2v2.6l4.4 2.8c.3.2.45.5.45.85v.6L9.25 9.2v2.75l1.5 1.2v1.1L8 13.5l-2.75.75v-1.1l1.5-1.2V9.2L1.9 10.5v-.6c0-.35.15-.65.45-.85l4.4-2.8v-2.6c0-1.05.5-2 1.25-2Z" />
          </g>
        </>
      )}
    </Icon>
  )
}

export { PlaneIcon }
