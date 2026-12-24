import { EASE_IN_OUT, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The person nods as the plus takes a quarter turn. */
const motion: IconMotion = {
  head: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(0.8px)", offset: 0.3, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  sign: {
    origin: "13px 6px",
    frames: [
      { transform: "rotate(0deg)", easing: EASE_IN_OUT },
      { transform: "rotate(102deg)", offset: 0.55, easing: EASE_IN_OUT },
      { transform: "rotate(87deg)", offset: 0.8, easing: EASE_IN_OUT },
      { transform: "rotate(90deg)" },
    ],
  },
}

function UserPlusIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="head" d="M6 1.4a3.35 3.35 0 1 0 0 6.7 3.35 3.35 0 0 0 0 -6.7Z" {...SOLID} />
          <path data-part="body" d="M6 9.5c2.7 0 4.85 1.55 5.35 3.9.17.85-.45 1.6-1.25 1.6H1.9C1.1 15 .48 14.25.65 13.4 1.15 11.05 3.3 9.5 6 9.5Z" {...SOLID} />
          <path data-part="sign" d="M13 4.25v3.5M11.25 6h3.5" />
        </>
      ) : (
        <>
          <path data-part="head" d="M6 2.15a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0 -5.2Z" />
          <path data-part="body" d="M1.4 13.75c.4-2.15 2.25-3.5 4.6-3.5s4.2 1.35 4.6 3.5" />
          <path data-part="sign" d="M13 4.25v3.5M11.25 6h3.5" />
        </>
      )}
    </Icon>
  )
}

export { UserPlusIcon }
