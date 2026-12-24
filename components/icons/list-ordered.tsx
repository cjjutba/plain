import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The rows slide along and spring back, one after the other. */
const motion: IconMotion = {
  first: {
    duration: 420,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.5px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  second: {
    delay: 80,
    duration: 420,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.5px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function ListOrderedIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="numbers" d="M2.4 3l1.1-.75V6M2.2 10.6c0-.75.55-1.25 1.25-1.25s1.2.45 1.2 1.1c0 1.05-1.55 1.75-2.4 3.05h2.5" strokeWidth={1.5} />
          <path data-part="first" d="M7.75 4.25h6" strokeWidth={2.25} />
          <path data-part="second" d="M7.75 11.75h6" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="numbers" d="M2.4 3l1.1-.75V6M2.2 10.6c0-.75.55-1.25 1.25-1.25s1.2.45 1.2 1.1c0 1.05-1.55 1.75-2.4 3.05h2.5" strokeWidth={1.25} />
          <path data-part="first" d="M7.75 4.25h6" />
          <path data-part="second" d="M7.75 11.75h6" />
        </>
      )}
    </Icon>
  )
}

export { ListOrderedIcon }
