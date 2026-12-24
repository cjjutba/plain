import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lid tips up, drops back on and the box takes the knock. */
const motion: IconMotion = {
  lid: {
    origin: "8px 4px",
    frames: [
      { transform: "translateY(0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translateY(-1.6px) rotate(-5deg)", offset: 0.32, easing: EASE_IN },
      { transform: "translateY(0px) rotate(0deg)", offset: 0.6, easing: EASE_OUT },
      { transform: "translateY(-0.45px) rotate(0deg)", offset: 0.8, easing: EASE_IN },
      { transform: "translateY(0px) rotate(0deg)" },
    ],
  },
  box: {
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(0px)", offset: 0.58, easing: EASE_OUT },
      { transform: "translateY(0.6px)", offset: 0.72, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function ArchiveIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="lid" d="M2.75 1.75h10.5a1.75 1.75 0 0 1 1.75 1.75v1a1.75 1.75 0 0 1 -1.75 1.75h-10.5a1.75 1.75 0 0 1 -1.75 -1.75v-1a1.75 1.75 0 0 1 1.75 -1.75Z" {...SOLID} />
          <path data-part="box" d="M2.75 7.25h10.5a0.5 0.5 0 0 1 0.5 0.5v3.5a2.75 2.75 0 0 1 -2.75 2.75h-6a2.75 2.75 0 0 1 -2.75 -2.75v-3.5a0.5 0.5 0 0 1 0.5 -0.5ZM6 9.75c0-0.41 0.34-0.75 0.75-0.75h2.5c0.41 0 0.75 0.34 0.75 0.75c0 0.41-0.34 0.75-0.75 0.75h-2.5c-0.41 0-0.75-0.34-0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="lid" d="M2.75 2.5h10.5a1 1 0 0 1 1 1v1a1 1 0 0 1 -1 1h-10.5a1 1 0 0 1 -1 -1v-1a1 1 0 0 1 1 -1Z" />
          <path data-part="box" d="M3 8.25v3a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3" />
          <path data-part="box" d="M6.75 9.5h2.5" />
        </>
      )}
    </Icon>
  )
}

export { ArchiveIcon }
