import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It leans further open and springs back. */
const motion: IconMotion = {
  front: {
    origin: "8px 13.25px",
    frames: [
      { transform: "skewX(0deg) scaleY(1)", easing: EASE_OUT },
      { transform: "skewX(-11deg) scaleY(0.84)", offset: 0.34, easing: SPRING },
      { transform: "skewX(0deg) scaleY(1)" },
    ],
  },
}

function FolderOpenIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="back" d="M4 1.75h1.75c.69 0 1.35.26 1.85.73l1.1 1.02h2.8c1.1 0 2.05.65 2.5 1.58.16.33-.09.67-.45.67H5.2a3 3 0 0 0-2.85 2.05L1.9 9.2c-.1.35-.65.28-.65-.1V4.5A2.75 2.75 0 0 1 4 1.75Z" {...SOLID} />
          <path data-part="front" d="M4.17 8.55c0.14-0.38 0.42-0.79 0.72-1.01c0.3-0.22 0.78-0.37 1.18-0.39l6.94 0c0.48 0.04 1.08 0.31 1.36 0.7c0.28 0.39 0.36 1.04 0.25 1.51l-0.94 2.96c-0.15 0.42-0.46 0.86-0.8 1.1c-0.34 0.25-0.85 0.41-1.29 0.42l-7.05 0c-0.42-0.03-0.96-0.27-1.21-0.61c-0.25-0.34-0.32-0.93-0.22-1.34Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="back" d="M2 11V4.5a2 2 0 0 1 2-2h1.75c.5 0 .97.19 1.33.52L8.4 4.25h3.1A2 2 0 0 1 13.45 5.8" />
          <path data-part="front" d="M4.74 8.73A1.4 1.4 0 0 1 6.07 7.75L13 7.75A1.1 1.1 0 0 1 14.04 9.18L13.1 12.14A1.6 1.6 0 0 1 11.58 13.25L4.53 13.25A0.9 0.9 0 0 1 3.67 12.08Z" />
        </>
      )}
    </Icon>
  )
}

export { FolderOpenIcon }
