/*
 * The guides list props of shadcn's parts that Plain's do not take
 * (MISSING_PROPS in lib/install.ts). Each line below is one of them, so the
 * typecheck fails when the kit starts to take it and the list is out of date.
 */
import { expect, test } from "vitest";

import { AlertDialogCancel, AlertDialogContent } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { FieldError, FieldLegend } from "@/components/ui/field";
import { PaginationLink } from "@/components/ui/pagination";
import { TabsList } from "@/components/ui/tabs";
import { ToggleGroup } from "@/components/ui/toggle-group";
import { MISSING_PROPS } from "@/lib/install";

const REFUSED = [
  // @ts-expect-error no size
  <AlertDialogContent key="AlertDialogContent" size="sm" />,
  // @ts-expect-error no variant
  <AlertDialogCancel key="AlertDialogCancel" variant="ghost" />,
  // @ts-expect-error no size
  <AlertDialogCancel key="AlertDialogCancel" size="sm" />,
  // @ts-expect-error no secondary
  <Badge key="Badge" variant="secondary" />,
  // @ts-expect-error no ghost
  <Badge key="Badge" variant="ghost" />,
  // @ts-expect-error no link
  <Badge key="Badge" variant="link" />,
  // @ts-expect-error no size
  <Card key="Card" size="sm" />,
  // @ts-expect-error no errors
  <FieldError key="FieldError" errors={[]} />,
  // @ts-expect-error no variant
  <FieldLegend key="FieldLegend" variant="label" />,
  // @ts-expect-error no size
  <PaginationLink key="PaginationLink" size="icon" />,
  // @ts-expect-error no default
  <TabsList key="TabsList" variant="default" />,
  // @ts-expect-error no variant
  <ToggleGroup key="ToggleGroup" type="single" variant="outline" />,
  // @ts-expect-error no size
  <ToggleGroup key="ToggleGroup" type="single" size="sm" />,
  // @ts-expect-error no spacing
  <ToggleGroup key="ToggleGroup" type="single" spacing={2} />,
];

test("every part in the list of missing props is checked here", () => {
  expect([...new Set(REFUSED.map((part) => part.key))]).toEqual(MISSING_PROPS.map((p) => p.part));
});
