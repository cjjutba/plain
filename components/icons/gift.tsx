import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lid pops off the box, tips and drops back on. */
const motion: IconMotion = {
  lid: {
    origin: "8px 6px",
    frames: [
      { transform: "translateY(0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translateY(-1.4px) rotate(-7deg)", offset: 0.36, easing: EASE_IN },
      { transform: "translateY(0px) rotate(0deg)", offset: 0.64, easing: EASE_OUT },
      { transform: "translateY(-0.4px) rotate(2deg)", offset: 0.8, easing: EASE_IN },
      { transform: "translateY(0px) rotate(0deg)" },
    ],
  },
  box: {
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(0px)", offset: 0.62, easing: EASE_OUT },
      { transform: "translateY(0.5px)", offset: 0.76, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function GiftIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="lid" d="M7.6 3.75H4.9a1.45 1.45 0 0 1 0-2.9c1.2 0 2.2 1.1 2.7 2.9ZM8.4 3.75h2.7a1.45 1.45 0 0 0 0-2.9c-1.2 0-2.2 1.1-2.7 2.9Z" {...SOLID} />
          <path data-part="lid" d="M2.5 4.6h11A1.5 1.5 0 0 1 15 6.1v.65a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 6.75V6.1a1.5 1.5 0 0 1 1.5-1.5Z" {...SOLID} />
          <path data-part="box" d="M2.25 9.5h5.1V15H5a2.75 2.75 0 0 1-2.75-2.75ZM8.65 9.5h5.1v2.75A2.75 2.75 0 0 1 11 15H8.65Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="lid" d="M2.75 5h10.5a1 1 0 0 1 1 1v.75a1 1 0 0 1-1 1H2.75a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM8 5C7 2.7 5.9 1.9 4.9 1.9A1.55 1.55 0 0 0 4.9 5M8 5c1-2.3 2.1-3.1 3.1-3.1a1.55 1.55 0 0 1 0 3.1" />
          <path data-part="box" d="M3 10v2.25a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V10M8 10v4.25" />
        </>
      )}
    </Icon>
  )
}

export { GiftIcon }
