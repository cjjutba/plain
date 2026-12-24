"use client";

import { useCallback, useState } from "react";

import type { Entry } from "@/lib/library";

/* One copy for every search on the page. It is dropped after a failure, so the next try asks again. */
let loading: Promise<Entry[]> | undefined;

const load = () =>
  (loading ??= fetch("/api/library")
    .then((answer) => {
      if (!answer.ok) throw new Error(`The list answered ${answer.status}`);
      return answer.json() as Promise<Entry[]>;
    })
    .catch((error) => {
      loading = undefined;
      throw error;
    }));

/** Everything Plain has, once `want` was called. */
export function useLibrary() {
  const [entries, setEntries] = useState<Entry[]>();
  const [failed, setFailed] = useState(false);
  const want = useCallback(() => {
    load().then(
      (list) => {
        setEntries(list);
        setFailed(false);
      },
      () => setFailed(true),
    );
  }, []);
  return { entries, failed, want };
}
