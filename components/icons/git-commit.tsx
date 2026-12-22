import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The commit slides along the line. */
const motion: IconMotion = {
  node: {
    frames: [
      { transform: "none" },
      { transform: "translate(1.4px, 0px)" },
      { transform: "none" },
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
