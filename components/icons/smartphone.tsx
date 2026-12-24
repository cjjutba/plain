import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It buzzes, less each time. */
const motion: IconMotion = {
  phone: {
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-10deg)", offset: 0.14 },
      { transform: "rotate(9deg)", offset: 0.3 },
      { transform: "rotate(-7deg)", offset: 0.46 },
      { transform: "rotate(5deg)", offset: 0.62 },
      { transform: "rotate(-3deg)", offset: 0.78 },
      { transform: "rotate(0deg)" },
    ],
  },
}

function SmartphoneIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="phone" d="M6.25 1h3.5a2.75 2.75 0 0 1 2.75 2.75v8.5a2.75 2.75 0 0 1 -2.75 2.75h-3.5a2.75 2.75 0 0 1 -2.75 -2.75v-8.5a2.75 2.75 0 0 1 2.75 -2.75ZM6.5 11.6c0-0.41 0.34-0.75 0.75-0.75h1.5c0.41 0 0.75 0.34 0.75 0.75c0 0.41-0.34 0.75-0.75 0.75h-1.5c-0.41 0-0.75-0.34-0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="phone" d="M6.25 1.75h3.5a2 2 0 0 1 2 2v8.5a2 2 0 0 1 -2 2h-3.5a2 2 0 0 1 -2 -2v-8.5a2 2 0 0 1 2 -2Z" />
          <path data-part="phone" d="M7.25 11.6h1.5" />
        </>
      )}
    </Icon>
  )
}

export { SmartphoneIcon }
