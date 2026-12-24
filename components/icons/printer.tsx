import { EASE_IN_OUT, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The sheet is pulled in and feeds back out. */
const motion: IconMotion = {
  sheet: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-2px)", offset: 0.3, easing: EASE_IN_OUT },
      { transform: "translateY(0.7px)", offset: 0.62, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function PrinterIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path d="M4 1.75h8v2.5H4ZM2.75 5.25h10.5c.83 0 1.5.67 1.5 1.5v3.5c0 .83-.67 1.5-1.5 1.5H12V9H4v2.75H2.75c-.83 0-1.5-.67-1.5-1.5v-3.5c0-.83.67-1.5 1.5-1.5Z" {...SOLID} />
          <path data-part="sheet" d="M5.25 10.25h5.5v4h-5.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path d="M4.5 5.5v-3h7v3" />
          <path d="M4.5 11.5H3A1.25 1.25 0 0 1 1.75 10.25V6.75A1.25 1.25 0 0 1 3 5.5h10a1.25 1.25 0 0 1 1.25 1.25v3.5A1.25 1.25 0 0 1 13 11.5h-1.5" />
          <path data-part="sheet" d="M4.5 9.5h7v4h-7Z" />
        </>
      )}
    </Icon>
  )
}

export { PrinterIcon }
