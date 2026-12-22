import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lens looks around in a small loop and the handle follows. */
const motion: IconMotion = {
  lens: {
    frames: [
      { transform: "none" },
      { transform: "translate(-0.9px, 0.3px)" },
      { transform: "translate(0.3px, -0.9px)" },
      { transform: "none" },
    ],
  },
  handle: {
    delay: 50,
    duration: 350,
    frames: [
      { transform: "none" },
      { transform: "translate(-0.7px, 0.3px)" },
      { transform: "translate(0.3px, -0.7px)" },
      { transform: "none" },
    ],
  },
}

function SearchIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="lens" d="M6.75 1.25a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11ZM6.75 3.75a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" {...SOLID} />
          <path data-part="handle" d="M12.05 12.05l1.45 1.45" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="lens" d="M6.75 2.25a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z" />
          <path data-part="handle" d="M11.55 11.55l2.2 2.2" />
        </>
      )}
    </Icon>
  )
}

export { SearchIcon }
