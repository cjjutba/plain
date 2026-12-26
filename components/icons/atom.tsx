import { Icon, pop, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M12.77 12.77c-1.17 1.17-4.24 0-6.89-2.65s-3.82-5.73-2.65-6.89S7.47 3.23 10.12 5.88s3.82 5.73 2.65 6.89Z" },
  { part: "two", as: "line", d: "M12.77 3.23c1.17 1.17 0 4.24-2.65 6.89s-5.73 3.82-6.89 2.65S3.23 8.53 5.88 5.88s5.73-3.82 6.89-2.65Z", joined: true },
  { part: "core", as: "body", d: "M9.1 8a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", stone: true },
]

/* The electrons run round their orbits. */
const motion: IconMotion = {
  one: twist(30),
  two: twist(-30),
  core: pop(1.4),
}

function AtomIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AtomIcon }
