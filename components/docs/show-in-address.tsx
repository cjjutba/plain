"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

const KEY = "show";

/*
 * Keeps the filter of an overview in the address, as ?show=free or ?show=pro, so
 * a link can open it filtered. The radio buttons do the work without this. To
 * set the filter from elsewhere, go to that address or press the radio button.
 */
export function ShowInAddress({ name }: { name: string }) {
  const asked = useSearchParams().get(KEY);

  useEffect(() => {
    const options = [...document.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)];
    const wanted = options.find((option) => option.value === asked) ?? options[0];
    if (wanted) wanted.checked = true;

    const keep = (event: Event) => {
      const { value } = event.target as HTMLInputElement;
      const url = new URL(window.location.href);
      if (value === options[0].value) url.searchParams.delete(KEY);
      else url.searchParams.set(KEY, value);
      /* Not a step for the Back button. */
      window.history.replaceState(null, "", url);
    };
    options.forEach((option) => option.addEventListener("change", keep));
    return () => options.forEach((option) => option.removeEventListener("change", keep));
  }, [asked, name]);

  return null;
}
