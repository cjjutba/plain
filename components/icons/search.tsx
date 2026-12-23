import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lens looks round in a loop and the handle trails after it. */
const motion: IconMotion = {
  lens: {
    frames: [
      { transform: "translate(0px, 0px)" },
      { transform: "translate(-1.3px, 0.4px)", offset: 0.26 },
      { transform: "translate(0.2px, -1.3px)", offset: 0.52 },
      { transform: "translate(1px, 0.5px)", offset: 0.76 },
      { transform: "translate(0px, 0px)" },
    ],
  },
  handle: {
    delay: 40,
    duration: 460,
    frames: [
      { transform: "translate(0px, 0px)" },
      { transform: "translate(-1.3px, 0.4px)", offset: 0.26 },
      { transform: "translate(0.2px, -1.3px)", offset: 0.52 },
      { transform: "translate(1px, 0.5px)", offset: 0.76 },
      { transform: "translate(0px, 0px)" },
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
