import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The swatches fan out, one after the other, and fold back. */
const motion: IconMotion = {
  second: {
    origin: "4.4px 11.5px",
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(-12deg)", offset: 0.34, easing: SPRING },
      { transform: "rotate(0deg)" },
    ],
  },
  third: {
    origin: "4.4px 11.5px",
    delay: 70,
    duration: 430,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(9deg)", offset: 0.34, easing: SPRING },
      { transform: "rotate(0deg)" },
    ],
  },
}

function SwatchBookIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="first" d="M3.75 1.5h1.25a2.25 2.25 0 0 1 2.25 2.25v8.5a2.25 2.25 0 0 1 -2.25 2.25h-1.25a2.25 2.25 0 0 1 -2.25 -2.25v-8.5a2.25 2.25 0 0 1 2.25 -2.25ZM4.38 10.25a1 1 0 1 0 0 2 1 1 0 0 0 0 -2Z" {...SOLID} />
          <path data-part="second" d="M8.25 4.3c0-.4.16-.78.44-1.06l.58-.58a2.25 2.25 0 0 1 3.18 0l.95.95a2.25 2.25 0 0 1 0 3.18l-4.3 4.3c-.31.31-.85.09-.85-.35Z" {...SOLID} />
          <path data-part="third" d="M12.05 9.3c.25-.25.65-.3.95-.1a2.25 2.25 0 0 1 1.5 2.1v.95a2.25 2.25 0 0 1-2.25 2.25H8.1c-.45 0-.67-.54-.35-.85Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="first" d="M3.75 2.25h1.25a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1 -1.5 1.5h-1.25a1.5 1.5 0 0 1 -1.5 -1.5v-8.5a1.5 1.5 0 0 1 1.5 -1.5Z" />
          <path data-part="first" d="M4.38 10.35a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
          <path data-part="second" d="M8.75 4.55l1.05-1.05a1.5 1.5 0 0 1 2.12 0l.95.95a1.5 1.5 0 0 1 0 2.12L8.75 10.7" />
          <path data-part="third" d="M12.75 9.4a1.5 1.5 0 0 1 1 1.41v1.44a1.5 1.5 0 0 1-1.5 1.5H8.9" />
        </>
      )}
    </Icon>
  )
}

export { SwatchBookIcon }
