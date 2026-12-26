import Link from "next/link";

/**
 * A link to the page of an icon. A list shows hundreds, so it never loads a page by coming into
 * view. LoadNear does, when someone rests on it. Each of those is also a request the Worker
 * answers on Cloudflare, which has a limit a day.
 */
export function IconLink(props: Omit<React.ComponentProps<typeof Link>, "prefetch">) {
  return <Link prefetch={false} {...props} />;
}
