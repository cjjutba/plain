import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The loose block lifts, clicks into its corner and lets go. The rest feels the click. */
const motion: IconMotion = {
  block: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(0.9px, -0.9px)", offset: 0.24, easing: EASE_IN },
      { transform: "translate(-1px, 1px)", offset: 0.46 },
      { transform: "translate(-1px, 1px)", offset: 0.58, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  base: {
    frames: [
      { transform: "translate(0px, 0px)" },
      { transform: "translate(0px, 0px)", offset: 0.44, easing: EASE_OUT },
      { transform: "translate(-0.6px, 0.6px)", offset: 0.58, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function BlocksIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="base" d="M1.5 5.5c0.03-0.5 0.27-1.09 0.59-1.41c0.32-0.32 0.92-0.55 1.41-0.59h2c0.5 0.03 1.09 0.27 1.41 0.59c0.32 0.32 0.55 0.92 0.59 1.41v3h3c0.5 0.03 1.09 0.27 1.41 0.59c0.32 0.32 0.55 0.92 0.59 1.41v2c-0.03 0.5-0.27 1.09-0.59 1.41c-0.32 0.32-0.92 0.55-1.41 0.59h-7c-0.5-0.03-1.09-0.27-1.41-0.59c-0.32-0.32-0.55-0.92-0.59-1.41Z" {...SOLID} />
          <path data-part="block" d="M10.75 1.5h1.75a2 2 0 0 1 2 2v1.75a2 2 0 0 1 -2 2h-1.75a2 2 0 0 1 -2 -2v-1.75a2 2 0 0 1 2 -2Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="base" d="M2.25 5.5A1.25 1.25 0 0 1 3.5 4.25L5.5 4.25A1.25 1.25 0 0 1 6.75 5.5L6.75 8.5A0.75 0.75 0 0 0 7.5 9.25L10.5 9.25A1.25 1.25 0 0 1 11.75 10.5L11.75 12.5A1.25 1.25 0 0 1 10.5 13.75L3.5 13.75A1.25 1.25 0 0 1 2.25 12.5Z" />
          <path data-part="block" d="M10.75 2.25h1.75a1.25 1.25 0 0 1 1.25 1.25v1.75a1.25 1.25 0 0 1 -1.25 1.25h-1.75a1.25 1.25 0 0 1 -1.25 -1.25v-1.75a1.25 1.25 0 0 1 1.25 -1.25Z" />
        </>
      )}
    </Icon>
  )
}

export { BlocksIcon }
