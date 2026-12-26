import { Icon, act, hold, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M3 1.9L4.92 3.82" },
  { part: "bucket", as: "body", d: "M7.96 3.77l3.12 3.12c.76 .76 .75 1.68 0 2.43l-3.12 3.12c-.76 .76-1.67 .76-2.43 0l-3.12-3.12c-.75-.75-.76-1.67 0-2.43l3.12-3.12c.75-.75 1.68-.75 2.43 0Z", low: true, joined: true, lined: true },
  { part: "bucket", as: "line", d: "M2.03 8.6H11.46", lined: true },
  { part: "bucket", as: "body", d: "M7.96 3.77L11.08 6.89C11.31 7.12 11.47 7.38 11.56 7.65H1.93C2.02 7.38 2.18 7.12 2.41 6.89L5.53 3.77C6.28 3.02 7.21 3.02 7.96 3.77Z", low: true, joined: true, filled: true },
  { part: "bucket", as: "body", d: "M10.85 9.55L7.96 12.44C7.2 13.2 6.29 13.2 5.53 12.44L2.64 9.55Z", filled: true },
  { part: "drop", as: "body", d: "M13.4 10.4C14.2 11.4 14.75 12.2 14.75 13C14.75 13.9 14.15 14.5 13.4 14.5C12.65 14.5 12.05 13.9 12.05 13C12.05 12.2 12.6 11.4 13.4 10.4Z", stone: true },
]

/* The bucket leans back, tips over and pours, and its handle lags behind. The drop swells under the edge, falls and wobbles as it lands. */
const tipping = hold({ rotate: 13 }, "8.5px 10px")
const motion: IconMotion = {
  bucket: tipping,
  handle: [tipping, trail(tipping, 16, "5.2px 4.1px", 90)],
  drop: [act({ y: 1.1 }, "13.4px 14.5px", { delay: 180 }), act({ scaleX: -0.14, scaleY: 0.16 }, "13.4px 12.5px", { delay: 150 })],
}

function PaintBucketIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PaintBucketIcon }
