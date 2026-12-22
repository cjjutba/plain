import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The two arrows part, the way a list opens from the middle. */
const motion: IconMotion = {
  up: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.1px)" },
      { transform: "none" },
    ],
  },
  down: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, 1.1px)" },
      { transform: "none" },
    ],
  },
}

function ChevronsUpDownIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="up" d="M7.23 2.23c0.2-0.15 0.55-0.31 0.77-0.31c0.22 0 0.57 0.16 0.77 0.31l2.35 2.27c0.12 0.14 0.29 0.4 0.33 0.57c0.04 0.17 0.02 0.48-0.05 0.65c-0.07 0.17-0.27 0.41-0.41 0.51c-0.14 0.1-0.43 0.17-0.61 0.18l-4.7 0c-0.19-0.02-0.48-0.09-0.63-0.18c-0.14-0.1-0.34-0.33-0.41-0.51c-0.07-0.17-0.09-0.48-0.05-0.65c0.04-0.17 0.19-0.41 0.31-0.56Z" {...SOLID} />
          <path data-part="down" d="M7.23 13.77c0.2 0.15 0.55 0.31 0.77 0.31c0.22 0 0.57-0.16 0.77-0.31l2.35-2.27c0.12-0.14 0.29-0.4 0.33-0.57c0.04-0.17 0.02-0.48-0.05-0.65c-0.07-0.17-0.27-0.41-0.41-0.51c-0.14-0.1-0.43-0.17-0.61-0.18h-4.7c-0.19 0.02-0.48 0.09-0.63 0.18c-0.14 0.1-0.34 0.33-0.41 0.51c-0.07 0.17-0.09 0.48-0.05 0.65c0.04 0.17 0.19 0.41 0.31 0.56Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="up" d="M4.75 6 8 2.75 11.25 6" />
          <path data-part="down" d="M4.75 10 8 13.25 11.25 10" />
        </>
      )}
    </Icon>
  )
}

export { ChevronsUpDownIcon }
