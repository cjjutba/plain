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
          <path d="M5.25 1.25h5.5a1.5 1.5 0 0 1 1.5 1.5v1.5h-8.5v-1.5a1.5 1.5 0 0 1 1.5-1.5ZM3.5 5.25h9a2.25 2.25 0 0 1 2.25 2.25v2.25a2 2 0 0 1-2 2H12V10a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v1.75h-.75a2 2 0 0 1-2-2V7.5A2.25 2.25 0 0 1 3.5 5.25Z" {...SOLID} />
          <path data-part="sheet" d="M6.25 10.25h3.5a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1h-3.5a1 1 0 0 1-1-1v-2.5a1 1 0 0 1 1-1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path d="M4.5 5.5v-2a1.25 1.25 0 0 1 1.25-1.25h4.5a1.25 1.25 0 0 1 1.25 1.25v2" />
          <path d="M4.5 11.5H3A1.25 1.25 0 0 1 1.75 10.25V6.75A1.25 1.25 0 0 1 3 5.5h10a1.25 1.25 0 0 1 1.25 1.25v3.5A1.25 1.25 0 0 1 13 11.5h-1.5" />
          <path data-part="sheet" d="M5.5 9.5h5a1 1 0 0 1 1 1v2.25a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V10.5a1 1 0 0 1 1-1Z" />
        </>
      )}
    </Icon>
  )
}

export { PrinterIcon }
