import { EASE_IN, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The awning is rolled up, drops open and bounces once. */
const motion: IconMotion = {
  awning: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.25px)", offset: 0.36, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.66, easing: EASE_OUT },
      { transform: "translateY(-0.35px)", offset: 0.83, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
}

function StoreIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="awning" d="M3.6 1.5h8.8a1.6 1.6 0 0 1 1.51 1.07l1.05 3a1 1 0 0 1 .04.28 2.65 2.65 0 0 1-4.85 1.5 2.65 2.65 0 0 1-4.3 0A2.65 2.65 0 0 1 1 5.85a1 1 0 0 1 .04-.28l1.05-3A1.6 1.6 0 0 1 3.6 1.5Z" {...SOLID} />
          <path d="M2.75 9.75h10.5a.25.25 0 0 1 .25.25v2a2.5 2.5 0 0 1-2.5 2.5h-1a.25.25 0 0 1-.25-.25V12.5a1.75 1.75 0 0 0-3.5 0v1.75a.25.25 0 0 1-.25.25H5A2.5 2.5 0 0 1 2.5 12v-2a.25.25 0 0 1 .25-.25Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="awning" d="M3.6 2.25h8.8a.9.9 0 0 1 .85.6l1 2.9a2.05 2.05 0 0 1-4.15.15 2.1 2.1 0 0 1-4.2 0 2.05 2.05 0 0 1-4.15-.15l1-2.9a.9.9 0 0 1 .85-.6Z" />
          <path d="M3 10.35V12a1.75 1.75 0 0 0 1.75 1.75h6.5A1.75 1.75 0 0 0 13 12v-1.65M6.5 13.5v-1a1.5 1.5 0 0 1 3 0v1" />
        </>
      )}
    </Icon>
  )
}

export { StoreIcon }
