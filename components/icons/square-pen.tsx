import { EASE_IN_OUT, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The pen makes a short stroke on the page and lifts off. */
const motion: IconMotion = {
  pen: {
    frames: [
      { transform: "translate(0px, 0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translate(-1px, 1px) rotate(-6deg)", offset: 0.28, easing: EASE_IN_OUT },
      { transform: "translate(0.7px, -0.3px) rotate(4deg)", offset: 0.58, easing: SPRING },
      { transform: "translate(0px, 0px) rotate(0deg)" },
    ],
  },
}

function SquarePenIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="page" d="M4.75 2h3.25c0.2 0 0.38 0.12 0.46 0.31c0.08 0.18 0.03 0.4-0.11 0.54l-2 2c-0.47 0.47-0.77 1.09-0.85 1.75l-0.45 3.1c-0.05 0.32 0.05 0.64 0.28 0.87c0.23 0.23 0.55 0.33 0.87 0.28l3.2-0.4c0.66-0.08 1.28-0.38 1.75-0.85l2-2c0.14-0.14 0.36-0.18 0.54-0.11c0.18 0.08 0.31 0.26 0.31 0.46v3.3c0 1.52-1.23 2.75-2.75 2.75h-6.5c-1.52 0-2.75-1.23-2.75-2.75v-6.5c0-1.52 1.23-2.75 2.75-2.75Z" {...SOLID} />
          <path data-part="pen" d="M7.45 9.63c-0.24 0.01-0.67-0.07-0.84-0.24c-0.17-0.17-0.26-0.57-0.25-0.81l0.23-1.18c0.05-0.18 0.18-0.44 0.3-0.58l4.44-4.44c0.26-0.23 0.72-0.45 1.07-0.45c0.35 0 0.8 0.21 1.06 0.44l0.16 0.16c0.23 0.26 0.45 0.72 0.45 1.07c0 0.35-0.21 0.8-0.44 1.06l-4.44 4.44c-0.14 0.12-0.39 0.25-0.57 0.3Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="page" d="M7.25 2.75h-2.5a2 2 0 0 0-2 2v6.5a2 2 0 0 0 2 2h6.5a2 2 0 0 0 2-2v-2.5" />
          <path data-part="pen" d="M6.86 9.5A0.3 0.3 0 0 1 6.5 9.14L6.86 7.47A0.6 0.6 0 0 1 7.02 7.18L11.52 2.68A1.1 1.1 0 0 1 13.08 2.68L13.32 2.92A1.1 1.1 0 0 1 13.32 4.48L8.82 8.98A0.6 0.6 0 0 1 8.53 9.14Z" />
        </>
      )}
    </Icon>
  )
}

export { SquarePenIcon }
