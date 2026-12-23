"use client";

import { Meter, MeterLabel, MeterTrack, MeterValue } from "@/components/ui/meter";

export default function MeterDemo() {
  return (
    <div className="grid w-full max-w-[300px] gap-6">
      <Meter value={42}>
        <MeterLabel>Seats</MeterLabel>
        <MeterValue>{() => "21 of 50"}</MeterValue>
        <MeterTrack />
      </Meter>
      <Meter value={78}>
        <MeterLabel>Storage</MeterLabel>
        <MeterValue>{() => "7.8 of 10 GB"}</MeterValue>
        <MeterTrack tone="warn" />
      </Meter>
      <Meter value={96}>
        <MeterLabel>API calls</MeterLabel>
        <MeterValue>{() => "96,000 of 100,000"}</MeterValue>
        <MeterTrack tone="danger" />
      </Meter>
    </div>
  );
}
