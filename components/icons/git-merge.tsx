import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The tip pops and the branch runs from it into the trunk again. */
const motion: IconMotion = {
  tip: {
    origin: "12.4px 11.5px",
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.6)", offset: 0.26, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
  branch: { draw: 7, duration: 460 },
}

function GitMergeIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="trunk" d="M6.1 4c0 1.14-.74 2.1-1.75 2.44V14a.75.75 0 0 1-1.5 0V6.44A2.5 2.5 0 1 1 6.1 4Z" {...SOLID} />
          <path data-part="tip" d="M12.4 9a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0 -5Z" {...SOLID} />
          <path data-part="branch" d="M8.15 11.5C6.6 11.5 5.4 10.5 4.95 8.8" />
        </>
      ) : (
        <>
          <path data-part="trunk" d="M3.6 6.4v7.6" />
          <path data-part="trunk" d="M3.6 2.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8Z" />
          <path data-part="tip" d="M12.4 9.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8Z" />
          <path data-part="branch" d="M8 11.5C5.2 11.5 3.6 9.9 3.6 7.4" />
        </>
      )}
    </Icon>
  )
}

export { GitMergeIcon }
