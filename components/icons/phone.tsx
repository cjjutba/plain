import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It jumps as it rings and shakes, less each time. */
const motion: IconMotion = {
  phone: {
    duration: 600,
    frames: [
      { transform: "translateY(0px) rotate(0deg)" },
      { transform: "translateY(-1px) rotate(-14deg)", offset: 0.14 },
      { transform: "translateY(-1px) rotate(12deg)", offset: 0.3 },
      { transform: "translateY(-0.6px) rotate(-9deg)", offset: 0.46 },
      { transform: "translateY(-0.3px) rotate(6deg)", offset: 0.62 },
      { transform: "translateY(0px) rotate(-3deg)", offset: 0.8 },
      { transform: "translateY(0px) rotate(0deg)" },
    ],
  },
}

function PhoneIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="phone" d="M1 3.5A2.5 2.5 0 0 1 3.5 1L4.96 1A1.8 1.8 0 0 1 6.61 2.09L7.62 4.45A1.8 1.8 0 0 1 7.03 6.6L6.08 7.31A0.01 0.01 0 0 0 6.08 7.32L6.66 8.38A2.45 2.45 0 0 0 7.62 9.34L8.68 9.92A0.01 0.01 0 0 0 8.69 9.92L9.4 8.97A1.8 1.8 0 0 1 11.55 8.38L13.91 9.39A1.8 1.8 0 0 1 15 11.04L15 12.5A2.5 2.5 0 0 1 12.5 15L12.45 15A11.45 11.45 0 0 1 1 3.55Z" {...SOLID} />
      ) : (
        <path data-part="phone" d="M1.75 3.5A1.75 1.75 0 0 1 3.5 1.75L4.96 1.75A1.05 1.05 0 0 1 5.92 2.39L6.93 4.74A1.05 1.05 0 0 1 6.59 5.99L5.45 6.84A0.5 0.5 0 0 0 5.31 7.48L6 8.74A3.2 3.2 0 0 0 7.26 10L8.52 10.69A0.5 0.5 0 0 0 9.16 10.55L10.01 9.41A1.05 1.05 0 0 1 11.26 9.07L13.61 10.08A1.05 1.05 0 0 1 14.25 11.04L14.25 12.5A1.75 1.75 0 0 1 12.5 14.25L12.45 14.25A10.7 10.7 0 0 1 1.75 3.55Z" />
      )}
    </Icon>
  )
}

export { PhoneIcon }
