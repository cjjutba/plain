"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

const KEY = "show";

/*
 * Keeps the filter of an overview in the address, as ?show=free or ?show=pro, so
 * a link can open it filtered. The radio buttons do the work without this. To
 * set the filter from elsewhere, go to that address or press the radio button.
 */
export function ShowInAddress({ name }: { name: string }) {
  const asked = useSearchParams().get(KEY);
  const started = useRef(false);

  useEffect(() => {
    const options = [...document.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)];
    const keep = () => {
      const value = options.find((option) => option.checked)?.value ?? options[0].value;
      const url = new URL(window.location.href);
      if (value === options[0].value) url.searchParams.delete(KEY);
      else url.searchParams.set(KEY, value);
      /* Not a step for the Back button. */
      window.history.replaceState(null, "", url);
    };
    /*
     * What the address asks for wins. Without that, someone can have pressed one
     * before this is loaded, and then the address follows them.
     */
    const wanted = options.find((option) => option.value === asked);
    const pressed = !started.current && !options[0].checked;
    started.current = true;
    if (!wanted && pressed) keep();
    else (wanted ?? options[0]).checked = true;

    options.forEach((option) => option.addEventListener("change", keep));
    return () => options.forEach((option) => option.removeEventListener("change", keep));
  }, [asked, name]);

  return null;
}
