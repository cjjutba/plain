import { FACE_KEY, WHO_COOKIE } from "./accounts";

/* For <head> alone, in a file of its own so no page downloads it again as code. lib/accounts.ts says what it does. */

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
