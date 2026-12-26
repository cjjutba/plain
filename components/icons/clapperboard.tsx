import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M2 6.5h12c.31 0 .5 .19 .5 .5v4.5c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-4.5c0-.31 .19-.5 .5-.5Z", low: true, joined: true },
  { part: "line", as: "line", d: "M4.5 10.25h4", cut: true },
  { part: "clap", as: "body", d: "M2.5 3.25l11 0c.62 0 1 .38 1 1l0 1.25c0 .62-.38 1-1 1l-11 0c-.62 0-1-.38-1-1l0-1.25c0-.62 .38-1 1-1Z", over: true, stone: true },
  { part: "clap", as: "line", d: "M5.75 3.25L4.25 6.5M10 3.25L8.5 6.5", cut: true },
]

/* The clapper opens and snaps shut. */
const motion: IconMotion = {
  board: settle(0.4, { delay: 420 }),
  line: settle(0.4, { delay: 420 }),
  clap: tip(-13, "2px 6.5px"),
}

function ClapperboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClapperboardIcon }
