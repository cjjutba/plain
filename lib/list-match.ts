import type { Entry } from "@/lib/library";
import type { ListPage } from "@/lib/list-query";

/* What a list page shows. It is apart from lib/list-query.ts, which every page loads. */

/** Whether a page lists something. The screens of a product are only on the page of the product. */
export const isOnList = (list: ListPage, entry: Entry) => entry.kind === list.kind && (list.group === undefined || entry.from === list.group) && !(entry.kind === "screen" && entry.href.startsWith("/products/"));

/** Whether the filter of the page lets it through. components/docs/show-in-address.tsx keeps that as ?show=. */
export const isShown = (entry: Entry, show = new URLSearchParams(location.search).get("show")) => (show !== "free" && show !== "pro") || entry.pro === (show === "pro");
