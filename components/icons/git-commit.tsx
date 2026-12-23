import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The commit draws back, slides along the line and springs home. */
const motion: IconMotion = {
  node: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(1.75px)", offset: 0.48, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function GitCommitIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="node" d="M8 4.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0 -6.8Z" {...SOLID} />
          <path data-part="line" d="M1.5 8h1.1M13.4 8h1.1" />
        </>
      ) : (
        <>
          <path data-part="node" d="M8 5.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0 -5.2Z" />
          <path data-part="line" d="M1.5 8h1.4M13.1 8h1.4" />
        </>
      )}
    </Icon>
  )
}

export { GitCommitIcon }
