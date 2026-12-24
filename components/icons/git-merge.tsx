import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The branch runs back into the trunk. */
const motion: IconMotion = {
  branch: {
    easing: EASE_OUT,
    frames: [
      { strokeDasharray: "0 9" },
      { strokeDasharray: "9 9" },
    ],
  },
  tip: {
    origin: "11.75px 11.5px",
    frames: [
      { transform: "scale(0.8)" },
      { transform: "scale(1.12)" },
      { transform: "none" },
    ],
  },
}

function GitMergeIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="trunk" d="M6.9 4c0 1.2-.8 2.22-1.9 2.54v7.46a.75.75 0 0 1-1.5 0V6.54A2.65 2.65 0 1 1 6.9 4Z" {...SOLID} />
          <path data-part="tip" d="M11.75 8.85a2.65 2.65 0 1 0 0 5.3 2.65 2.65 0 0 0 0 -5.3Z" {...SOLID} />
          <path data-part="branch" d="M7.6 11.5c-1.15-.05-2-.6-2.5-1.55" />
        </>
      ) : (
        <>
          <path data-part="trunk" d="M4.25 6.4v7.6" />
          <path data-part="trunk" d="M4.25 2.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8Z" />
          <path data-part="tip" d="M11.75 9.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8Z" />
          <path data-part="branch" d="M7.95 11.5C5.7 11.5 4.25 10.05 4.25 7.4" />
        </>
      )}
    </Icon>
  )
}

export { GitMergeIcon }
