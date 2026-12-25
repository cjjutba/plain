import { IS_PREVIEW, SITE_URL } from "./site";

/*
 * Accounts and buying. The pages are built everywhere but on the live site, where they
 * answer 404 until NEXT_PUBLIC_ACCOUNTS is 1. That also shows the buttons that lead to
 * them. What they ask is answered by a server that is not in this repository. docs/ACCOUNTS.md explains it.
 */
const LIVE = process.env.NEXT_PUBLIC_VERCEL_ENV === "production" || (process.env.PLAIN_STATIC === "1" && !IS_PREVIEW);
export const ACCOUNT_PAGES = process.env.NEXT_PUBLIC_ACCOUNTS === "1" || !LIVE;

/** The button to join, the one to save and the ones to buy. Off on every copy that doesn't ask for them. */
export const ACCOUNTS_ON = process.env.NEXT_PUBLIC_ACCOUNTS === "1";

/*
 * The account server leaves a cookie that says only whether someone is signed in and has Pro.
 * MEMBER_SCRIPT runs in <head> before the first paint and puts it on <html>, so every page opens
 * with the right header, and the home page as the right one of its two (the `member:` and `visitor:`
 * classes of globals.css). The picture of the header comes with it, as --face, or the letters of the
 * name. components/site/account/member.ts calls it again when someone signs in or out.
 */
export const WHO_COOKIE = /(?:^|; )plain_account=(free|pro)(?:;|$)/;
export const FACE_KEY = "plain-face";
/** Only a picture that is whole and in the text itself: this ends up in a style. */
const IMAGE = /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/;
export const MEMBER_SCRIPT = `(window.plainMember=function(arriving,face){
var first=face===undefined,html=document.documentElement,style=html.style,cookie=${WHO_COOKIE}.exec(document.cookie),who=cookie?cookie[1]:arriving?"in":"";
try{if(!who)localStorage.removeItem("${FACE_KEY}");else if(first&&cookie)face=JSON.parse(localStorage.getItem("${FACE_KEY}"))}catch(e){}
if(!who||!face||typeof face.letters!=="string")face=null;
var image=face&&${IMAGE}.test(face.image)&&face.image;
if(who)html.setAttribute("data-member",who);else html.removeAttribute("data-member");
html.toggleAttribute("data-face",!!face);
if(image)style.setProperty("--face","url("+image+")");else style.removeProperty("--face");
if(face&&!face.picture)style.setProperty("--face-letters",JSON.stringify(face.letters));else style.removeProperty("--face-letters");
if(first&&face&&face.picture&&!image){var early=new Image();early.referrerPolicy="no-referrer";early.src=face.picture}
})(location.pathname==="/signin"&&/[?&]done\\b/.test(location.search))`;

/** People join or sign in before the checkout. When false they pay first, and paying makes the account. */
export const JOIN_BEFORE_BUYING = true;

/** Where the shadcn CLI gets the parts of Pro, with a license key. */
export const PRO_REGISTRY_URL = `${SITE_URL}/pro/r/{name}.json`;
export const KEY_NAME = "PLAIN_LICENSE_KEY";
export const installOf = (name: string) => `npx shadcn@latest add @plain-pro/${name}`;

/*
 * The addresses the account server answers, on this site's own address so its cookies are ours. Cloudflare
 * passes them on in cloudflare-worker.ts, and Next with ACCOUNTS_URL. wrangler.jsonc lists them again.
 */
export const FORWARDED = ["/api/account", "/api/account/*", "/api/auth/*", "/api/code", "/api/buy", "/api/bought", "/api/polar", "/pro/r/*"];

/** Where an address goes there, or nothing for one of ours. */
export function forwardedPath(pathname: string) {
  const known = FORWARDED.some((one) => (one.endsWith("/*") ? pathname.startsWith(one.slice(0, -1)) : pathname === one));
  return known ? pathname.replace(/^\/pro(?=\/r\/)/, "") : undefined;
}
