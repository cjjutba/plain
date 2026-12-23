import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It swings on its string and dies down. */
const motion: IconMotion = {
  tag: {
    origin: "5.6px 5.6px",
    duration: 600,
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(16deg)", offset: 0.16 },
      { transform: "rotate(-12deg)", offset: 0.4 },
      { transform: "rotate(7deg)", offset: 0.62 },
      { transform: "rotate(-3deg)", offset: 0.82 },
      { transform: "rotate(0deg)" },
    ],
  },
}

function TagIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="tag" d="M1.5 3.85c0.03-0.6 0.3-1.28 0.69-1.66c0.38-0.38 1.07-0.66 1.66-0.69l3.7 0c0.67 0.03 1.44 0.35 1.94 0.81l4.3 4.3c0.47 0.52 0.8 1.3 0.8 1.94c0 0.64-0.33 1.42-0.8 1.94l-3.3 3.3c-0.52 0.47-1.3 0.8-1.94 0.8c-0.64 0-1.42-0.33-1.94-0.8l-4.3-4.3c-0.46-0.49-0.78-1.27-0.81-1.94ZM5.6 4.45a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0 -2.3Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="tag" d="M2.25 3.85a1.6 1.6 0 0 1 1.6-1.6h3.7a2 2 0 0 1 1.41.59l4.3 4.3a2 2 0 0 1 0 2.82l-3.3 3.3a2 2 0 0 1-2.82 0l-4.3-4.3a2 2 0 0 1-.59-1.41Z" />
          <path data-part="tag" d="M5.6 4.55a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0 -2.1Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { TagIcon }
