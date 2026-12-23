import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The change is pulled across and the branch it comes from gives a start. */
const motion: IconMotion = {
  pull: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(-0.9px)", offset: 0.48, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  head: {
    origin: "12px 12.25px",
    frames: [
      { transform: "scale(1)" },
      { transform: "scale(1)", offset: 0.2, easing: EASE_OUT },
      { transform: "scale(0.7)", offset: 0.48, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function GitPullRequestIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="base" d="M1.35 3.75c0-1.46 1.19-2.65 2.65-2.65c1.46 0 2.65 1.19 2.65 2.65c0 1.2-0.8 2.22-1.9 2.54v3.42c1.1 0.32 1.9 1.34 1.9 2.54c0 1.46-1.19 2.65-2.65 2.65c-1.46 0-2.65-1.19-2.65-2.65c0-1.2 0.8-2.22 1.9-2.54l0-3.42c-1.1-0.32-1.9-1.34-1.9-2.54Z" {...SOLID} />
          <path data-part="head" d="M12 9.6a2.65 2.65 0 1 0 0 5.3 2.65 2.65 0 0 0 0 -5.3Z" {...SOLID} />
          <path data-part="pull" d="M12 7.9V5.75a2 2 0 0 0-2-2H8.6M10.6 1.6 8.45 3.75l2.15 2.15" />
        </>
      ) : (
        <>
          <path data-part="base" d="M4 1.85a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8Z" />
          <path data-part="base" d="M4 10.35a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8Z" />
          <path data-part="base" d="M4 6v4" />
          <path data-part="head" d="M12 10.35a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8Z" />
          <path data-part="pull" d="M12 7.9V5.75a2 2 0 0 0-2-2H8.4M10.4 1.6 8.25 3.75 10.4 5.9" />
        </>
      )}
    </Icon>
  )
}

export { GitPullRequestIcon }
