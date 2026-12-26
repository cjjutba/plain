import { Icon, settle, swing, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tracks", as: "body", d: "M7.25 11.25h5.75c.93 0 1.5 .57 1.5 1.5v0c0 .93-.57 1.5-1.5 1.5h-5.75c-.93 0-1.5-.57-1.5-1.5v0c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "cab", as: "body", d: "M9.75 4.75h3c.78 0 1.25 .48 1.25 1.25v4.75c0 .31-.19 .5-.5 .5h-4.5c-.31 0-.5-.19-.5-.5v-4.75c0-.77 .48-1.25 1.25-1.25Z", low: true, joined: true },
  { part: "window", as: "line", d: "M10.75 7.5h1.25", cut: true },
  { part: "arm", as: "line", d: "M8.5 8.5L6.25 3 2.75 6.5", stone: true },
  { part: "bucket", as: "body", d: "M1.25 6.75h3.5v2c0 1.2-.8 1.75-2 1.75-.65 0-1-.2-1.5-.65Z", joined: true, stone: true },
]

/* It takes a scoop. */
const digging = swing(6, "8.5px 8.5px")
const motion: IconMotion = {
  tracks: settle(0.1),
  cab: settle(0.1),
  window: settle(0.1),
  arm: digging,
  bucket: [digging, trail(digging, 7, "2.9px 6.75px")],
}

function ExcavatorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ExcavatorIcon }
