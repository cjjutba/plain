import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The branch is drawn again and its tip pops out at the end. */
const motion: IconMotion = {
  branch: { draw: 7, duration: 420 },
  tip: {
    origin: "11.75px 4.25px",
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.4)", offset: 0.28 },
      { transform: "scale(0.4)", offset: 0.46, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function GitBranchIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="trunk" d="M1.6 11.75c0-1.2 0.8-2.22 1.9-2.54v-6.96c0-0.41 0.34-0.75 0.75-0.75c0.41 0 0.75 0.34 0.75 0.75l0 6.96c1.1 0.32 1.9 1.34 1.9 2.54c0 1.46-1.19 2.65-2.65 2.65c-1.46 0-2.65-1.19-2.65-2.65Z" {...SOLID} />
          <path data-part="tip" d="M11.75 1.6a2.65 2.65 0 1 0 0 5.3 2.65 2.65 0 0 0 0 -5.3Z" {...SOLID} />
          <path data-part="branch" d="M11.75 8c-.2 2.15-1.55 3.5-4.1 3.72" />
        </>
      ) : (
        <>
          <path data-part="trunk" d="M4.25 2.25v7.2" />
          <path data-part="trunk" d="M4.25 9.85a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8Z" />
          <path data-part="tip" d="M11.75 2.35a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8Z" />
          <path data-part="branch" d="M11.75 8c-.25 2.4-1.9 3.75-5 3.75" />
        </>
      )}
    </Icon>
  )
}

export { GitBranchIcon }
