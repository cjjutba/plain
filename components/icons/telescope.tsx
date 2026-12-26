import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M1.34 5.65l2.28-.74c.48-.15 .85 .04 1.01 .51l.43 1.33c.15 .48-.04 .85-.51 1.01l-2.28 .74c-.48 .15-.85-.04-1.01-.51l-.43-1.33c-.15-.48 .04-.85 .51-1.01Z" },
  { part: "tube", as: "body", d: "M4.69 3.67l4.09-1.33c.35-.11 .64 .03 .76 .39l1.08 3.33c.11 .35-.03 .64-.39 .76l-4.09 1.33c-.35 .11-.64-.03-.76-.39l-1.08-3.33c-.11-.35 .03-.64 .39-.76Z", low: true, joined: true },
  { part: "lens", as: "body", d: "M10.05 1.08l1.19-.39c.59-.19 1.07 .05 1.26 .64l1.33 4.09c.19 .59-.05 1.07-.64 1.26l-1.19 .39c-.59 .19-1.07-.05-1.26-.64l-1.33-4.09c-.19-.59 .05-1.07 .64-1.26Z", joined: true, stone: true },
  { part: "legs", as: "line", d: "M7.75 9.5L5 14.5M8.5 9.5l2.75 5M8.1 9.75v3" },
]

/* It turns to another star. */
const motion: IconMotion = {
  back: swing(-9, "8px 8px"),
  tube: swing(-9, "8px 8px"),
  lens: swing(-9, "8px 8px"),
  legs: settle(0.2),
}

function TelescopeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TelescopeIcon }
