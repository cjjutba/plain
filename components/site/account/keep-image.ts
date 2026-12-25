import { faceNow, showFace } from "./face";

/** A picture this small is what we ask Google for. A much larger one would slow every page down. */
const MOST = 60_000;
/** Addresses that gave no picture. The next page may try again. */
const refused = new Set<string>();

/** keepImage in face.tsx loads this, once for each new picture. */
export async function keepImage(picture: string) {
  if (refused.has(picture)) return;
  refused.add(picture);
  try {
    const response = await fetch(picture, { referrerPolicy: "no-referrer", credentials: "omit" });
    const blob = await response.blob();
    if (!response.ok || blob.size > MOST || !/^image\/(png|jpeg|webp|gif)$/.test(blob.type)) return;
    const text = await new Promise<string>((done, fail) => {
      const reader = new FileReader();
      reader.onload = () => done(reader.result as string);
      reader.onerror = fail;
      reader.readAsDataURL(blob);
    });
    const now = faceNow();
    if (now?.picture === picture) showFace({ ...now, image: text });
  } catch {
    /* No connection, or Google said no. The address still works for an <img>. */
  }
}
