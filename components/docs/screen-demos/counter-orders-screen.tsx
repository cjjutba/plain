"use client";

import { useState } from "react";

import { CounterOrdersScreen, type CounterOrdersScreenProps, type OrdersPlace } from "@/components/screens/counter-orders-screen";
import { BarChartIcon } from "@/components/icons/bar-chart";
import { BoxIcon } from "@/components/icons/box";
import { FileTextIcon } from "@/components/icons/file-text";
import { GlobeIcon } from "@/components/icons/globe";
import { HomeIcon } from "@/components/icons/home";
import { MegaphoneIcon } from "@/components/icons/megaphone";
import { SettingsIcon } from "@/components/icons/settings";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { TagIcon } from "@/components/icons/tag";
import { UserIcon } from "@/components/icons/user";
import { toast } from "@/components/ui/toast";

import { CUSTOMERS, ME, NOW, ORDERS, PRODUCTS, RATES, STAFF, TAX, VIEWS_OF_THE_SHOP } from "../samples/counter-orders-screen";
import { Asked, later, useViews } from "./shared";

const VIEWS = [
  { value: "main", label: "Main" },
  { value: "filter", label: "Search and filter" },
  { value: "columns", label: "Columns" },
  { value: "selected", label: "Orders selected" },
  { value: "order", label: "One order" },
  { value: "sent", label: "Partly fulfilled" },
  { value: "fulfill", label: "Mark as fulfilled" },
  { value: "refund", label: "Refund" },
  { value: "edit", label: "Edit order" },
  { value: "cancel", label: "Cancel order" },
  { value: "create", label: "Create order" },
  { value: "drafts", label: "Drafts" },
  { value: "fails", label: "A save that fails" },
  { value: "empty", label: "No orders yet" },
  { value: "nothing", label: "Nothing found" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Error" },
] as const;

const PLACES: Partial<Record<(typeof VIEWS)[number]["value"], OrdersPlace>> = {
  filter: { page: "orders", view: "unfulfilled", filters: [{ field: "payment", values: ["paid"] }], panel: "filter" },
  columns: { page: "orders", panel: "columns" },
  selected: { page: "orders", selected: ["o1048", "o1045", "o1043"] },
  order: { page: "order", id: "o1046" },
  sent: { page: "order", id: "o1042" },
  fulfill: { page: "order", id: "o1048", panel: "fulfill" },
  refund: { page: "refund", id: "o1046" },
  edit: { page: "edit", id: "o1046" },
  cancel: { page: "order", id: "o1045", panel: "cancel" },
  create: { page: "create", start: { lines: ORDERS[0].lines.slice(0, 1) } },
  drafts: { page: "drafts" },
  fails: { page: "order", id: "o1044", panel: "fulfill" },
  nothing: { page: "orders", query: "fountain pen", filters: [{ field: "channel", values: ["In store"] }] },
};

const LINKS = [
  { label: "Home", href: "#home", icon: <HomeIcon /> },
  { label: "Products", href: "#products", icon: <TagIcon /> },
  { label: "Customers", href: "#customers", icon: <UserIcon /> },
  { label: "Marketing", href: "#marketing", icon: <MegaphoneIcon /> },
  { label: "Stock", href: "#stock", icon: <BoxIcon /> },
  { label: "Pages", href: "#pages", icon: <FileTextIcon /> },
  { label: "Reports", href: "#reports", icon: <BarChartIcon /> },
];

/* Not a logo of anyone, a plain shape. */
const mark = (
  <svg viewBox="0 0 24 24" className="size-6" fill="none">
    <path d="M4 7h16v13H4z" fill="#ffffff" />
    <path d="M4 7l3-4h10l3 4z" fill="#9a9a9a" />
    <path d="M9 12h6" stroke="#0a0a0a" strokeWidth="2" />
  </svg>
);

/* Order #1044 can't be marked as fulfilled. It goes back to how it was and says why. */
const update: CounterOrdersScreenProps["onUpdate"] = async (order, action) => {
  await later(600);
  if (order.id === "o1044" && action.type === "fulfill") return { error: "Parcel Post did not answer. Try again." };
};

function Shop({ view }: { view: (typeof VIEWS)[number]["value"] }) {
  const [asked, setAsked] = useState<"loading" | "loaded">();
  return (
    <CounterOrdersScreen
      appName="Acme"
      logo={mark}
      defaultOrders={view === "empty" ? [] : ORDERS}
      defaultPlace={PLACES[view]}
      loading={view === "loading" || asked === "loading"}
      error={view === "error" && !asked ? "The connection to the shop was lost." : undefined}
      onRetry={async () => {
        setAsked("loading");
        await later(900);
        setAsked("loaded");
      }}
      products={PRODUCTS}
      customers={CUSTOMERS}
      staff={STAFF}
      me={ME}
      now={NOW}
      tax={TAX}
      shippingRates={RATES}
      carriers={[
        { name: "Parcel Post", href: "https://parcelpost.example/track/{number}" },
        { name: "Bluebox", href: "https://bluebox.example/{number}" },
      ]}
      views={VIEWS_OF_THE_SHOP}
      onViewsChange={() => later(300)}
      onCreate={async () => {
        await later(600);
      }}
      onUpdate={update}
      onDeleteDraft={() => later(400)}
      onCreateLabel={(order) => toast(`Buy a label for ${order.number} here`)}
      links={LINKS}
      channels={[
        { label: "Online store", href: "#store", icon: <GlobeIcon /> },
        { label: "In store", href: "#till", icon: <SmartphoneIcon /> },
      ]}
      footerLinks={[{ label: "Settings", href: "#settings", icon: <SettingsIcon /> }]}
      accountLinks={[
        { label: "Your account", href: "#account" },
        { label: "Sign out", href: "#sign-out" },
      ]}
      helpHref="#help"
      mapHref={(a) => `https://maps.example/?q=${encodeURIComponent([a.line1, a.city, a.region].filter(Boolean).join(", "))}`}
      onNavigate={(href) => toast(`Your app opens ${href}`)}
    />
  );
}

function CounterOrdersScreenDemo() {
  const { view, picked, picker } = useViews(VIEWS, "bottom-right");
  return (
    <>
      <Shop key={picked} view={view} />
      {picker}
    </>
  );
}

export default function CounterOrdersScreenPreview() {
  return (
    <Asked>
      <CounterOrdersScreenDemo />
    </Asked>
  );
}
