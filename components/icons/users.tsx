import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The second person steps out from behind and the first makes room. */
const motion: IconMotion = {
  back: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.5px)", offset: 0.34, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  front: {
    delay: 50,
    duration: 450,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-0.8px)", offset: 0.34, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function UsersIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="front" d="M5.75 1.5a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0 -6.5Z" {...SOLID} />
          <path data-part="front" d="M5.75 9.5c2.7 0 4.85 1.55 5.35 3.9c0.17 0.85-0.45 1.6-1.25 1.6h-8.2c-0.8 0-1.42-0.75-1.25-1.6c0.5-2.35 2.65-3.9 5.35-3.9Z" {...SOLID} />
          <path data-part="back" d="M10.9 2.1a2.85 2.85 0 0 1 0 5.3M12.9 10.6c1 .6 1.65 1.6 1.85 2.9" />
        </>
      ) : (
        <>
          <path data-part="front" d="M5.75 2.4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0 -5Z" />
          <path data-part="front" d="M1.25 13.5c.4-2.05 2.2-3.25 4.5-3.25s4.1 1.2 4.5 3.25" />
          <path data-part="back" d="M10.75 2.6a2.5 2.5 0 0 1 0 4.6M12.4 10.75c1.25.5 2.05 1.45 2.35 2.75" />
        </>
      )}
    </Icon>
  )
}

export { UsersIcon }
