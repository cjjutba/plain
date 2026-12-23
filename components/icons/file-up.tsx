import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The corner flicks up. The arrow dips and lifts off the page. */
const motion: IconMotion = {
  corner: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(1.1px, -1.1px)", offset: 0.32, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  arrow: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(0.7px)", offset: 0.22, easing: EASE_OUT },
      { transform: "translateY(-1.5px)", offset: 0.5, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function FileUpIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="page" d="M5.25 1h3a.5.5 0 0 1 .5.5v2.75A2 2 0 0 0 10.75 6.25H13a.5.5 0 0 1 .5.5v5.5A2.75 2.75 0 0 1 10.75 15h-5.5a2.75 2.75 0 0 1-2.75-2.75v-8.5A2.75 2.75 0 0 1 5.25 1ZM8 12.68c-0.37 0-0.67-0.3-0.67-0.67v-2.37l-0.75 0.75c-0.26 0.26-0.69 0.26-0.95 0c-0.26-0.26-0.26-0.69 0-0.95l1.9-1.9c0.26-0.26 0.69-0.26 0.95 0l1.9 1.9c0.26 0.26 0.26 0.69 0 0.95c-0.26 0.26-0.69 0.26-0.95 0l-0.75-0.75v2.37c0 0.37-0.3 0.68-0.67 0.68Z" {...SOLID} />
          <path data-part="corner" d="M9.75 1.85c0-.5.6-.75.95-.4l2.35 2.35c.35.35.1.95-.4.95H10.75a1 1 0 0 1-1-1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="page" d="M7.75 1.75H5.25a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2h5.5a2 2 0 0 0 2-2V7.25" />
          <path data-part="corner" d="M10.25 1.9v1.85a1 1 0 0 0 1 1h1.85" />
          <path data-part="arrow" d="M8 12V8.25M6.1 9.9 8 8l1.9 1.9" />
        </>
      )}
    </Icon>
  )
}

export { FileUpIcon }
