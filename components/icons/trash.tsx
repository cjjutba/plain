import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lid tips open on its right corner, hangs, and drops shut. The bin takes the knock. */
const motion: IconMotion = {
  lid: {
    origin: "13px 4.25px",
    frames: [
      { transform: "translateY(0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translateY(-0.9px) rotate(18deg)", offset: 0.28 },
      { transform: "translateY(-0.9px) rotate(18deg)", offset: 0.46, easing: EASE_IN },
      { transform: "translateY(0px) rotate(0deg)", offset: 0.68, easing: EASE_OUT },
      { transform: "translateY(-0.2px) rotate(5deg)", offset: 0.84, easing: EASE_IN },
      { transform: "translateY(0px) rotate(0deg)" },
    ],
  },
  body: {
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(0px)", offset: 0.66, easing: EASE_OUT },
      { transform: "translateY(0.5px)", offset: 0.78, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function TrashIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="lid" d="M2.75 4.25h10.5M5.75 4.25v-.5a2 2 0 0 1 2-2h.5a2 2 0 0 1 2 2v.5" />
          <path data-part="body" d="M3.96 6.25h8.08a1 1 0 0 1 1 1.08l-.4 4.65A2.75 2.75 0 0 1 9.9 14.5H6.1a2.75 2.75 0 0 1-2.74-2.52l-.4-4.65a1 1 0 0 1 1-1.08Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="lid" d="M2.75 4.25h10.5M5.75 4.25v-.5a2 2 0 0 1 2-2h.5a2 2 0 0 1 2 2v.5" />
          <path data-part="body" d="M3.75 7l.42 4.92a2 2 0 0 0 2 1.83h3.66a2 2 0 0 0 2-1.83L12.25 7" />
        </>
      )}
    </Icon>
  )
}

export { TrashIcon }
