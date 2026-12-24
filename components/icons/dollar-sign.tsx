import { Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It spins once like a coin. */
const motion: IconMotion = {
  coin: {
    frames: [
      { transform: "none" },
      { transform: "scaleX(0.25)" },
      { transform: "none" },
    ],
  },
}

function DollarSignIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="coin" d="M11.2 5.75C10.9 4.4 9.8 3.65 8 3.65 6.1 3.65 4.9 4.5 4.9 5.75 4.9 7.1 6.1 7.65 8 8s3.1.9 3.1 2.25c0 1.25-1.2 2.1-3.1 2.1-1.8 0-2.9-.75-3.2-2.1M8 1.75v1.9M8 12.35v1.9" strokeWidth={2.25} />
      ) : (
        <path data-part="coin" d="M11.4 5.75C11.1 4.3 9.9 3.4 8 3.4 6 3.4 4.65 4.35 4.65 5.75 4.65 7.25 6 7.65 8 8s3.35.75 3.35 2.25c0 1.4-1.35 2.35-3.35 2.35-1.9 0-3.1-.9-3.4-2.35M8 1.5v1.9M8 12.6v1.9" />
      )}
    </Icon>
  )
}

export { DollarSignIcon }
