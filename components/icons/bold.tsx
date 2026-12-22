import { Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The letter gets heavier. */
const motion: IconMotion = {
  letter: {
    frames: [
      { strokeWidth: 1.5 },
      { strokeWidth: 2.75 },
      { strokeWidth: 1.75 },
    ],
  },
}

function BoldIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="letter" d="M4.75 8V4a1 1 0 0 1 1-1h2.9a2.5 2.5 0 0 1 0 5h-3.9Zm0 0h4.65a2.5 2.5 0 0 1 0 5H5.75a1 1 0 0 1-1-1V8Z" strokeWidth={2.4} />
        </>
      ) : (
        <>
          <path data-part="letter" d="M4.75 8V4a1 1 0 0 1 1-1h2.9a2.5 2.5 0 0 1 0 5h-3.9Zm0 0h4.65a2.5 2.5 0 0 1 0 5H5.75a1 1 0 0 1-1-1V8Z" strokeWidth={1.75} />
        </>
      )}
    </Icon>
  )
}

export { BoldIcon }
