"use client";

import { useState } from "react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

export default function SliderDemo() {
  const [volume, setVolume] = useState([60]);
  const [price, setPrice] = useState([20, 80]);
  return (
    <div className="grid w-full max-w-[300px] gap-7">
      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <Label id="slider-volume">Volume</Label>
          <span className="font-mono text-[12.5px] text-ink-2">{volume[0]}%</span>
        </div>
        <Slider value={volume} onValueChange={setVolume} getValueText={(value) => `${value}%`} aria-labelledby="slider-volume" />
      </div>
      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <Label id="slider-price">Price range</Label>
          <span className="font-mono text-[12.5px] text-ink-2">
            ${price[0]} to ${price[1]}
          </span>
        </div>
        <Slider
          value={price}
          onValueChange={setPrice}
          step={5}
          aria-labelledby="slider-price"
          thumbLabels={["From", "To"]}
          getValueText={(value) => `$${value}`}
        />
      </div>
    </div>
  );
}
