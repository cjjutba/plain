"use client";

import { Label } from "@/components/ui/label";
import { NumberField, NumberFieldDecrement, NumberFieldGroup, NumberFieldIncrement, NumberFieldInput } from "@/components/ui/number-field";

export default function NumberFieldDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-6">
      <NumberField defaultValue={5} min={1} max={50} id="number-seats">
        <Label htmlFor="number-seats">Seats</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField defaultValue={49} min={0} step={0.5} format={{ style: "currency", currency: "USD" }} id="number-price">
        <Label htmlFor="number-price">Price</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput className="w-[10ch]" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </div>
  );
}
