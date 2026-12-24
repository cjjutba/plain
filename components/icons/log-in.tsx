import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The arrow draws back, darts through the door and springs home. */
const motion: IconMotion = {
  arrow: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-0.75px, 0px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translate(1.75px, 0px)", offset: 0.48, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function LogInIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="door" d="M9.5 2h1.75A2.75 2.75 0 0 1 14 4.75v6.5A2.75 2.75 0 0 1 11.25 14H9.5a.75.75 0 0 1-.75-.75V2.75A.75.75 0 0 1 9.5 2Z" {...SOLID} />
          <path data-part="arrow" d="M1.75 8h4.5M4.25 5.75 6.5 8l-2.25 2.25" />
        </>
      ) : (
        <>
          <path data-part="door" d="M9.75 2.75h1.5a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2h-1.5" />
          <path data-part="arrow" d="M2.25 8h7M6.25 5l3 3-3 3" />
        </>
      )}
    </Icon>
  )
}

export { LogInIcon }
