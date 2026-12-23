"use client";

import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar";

const FACES = {
  JR: { src: "/people/jr.svg", name: "Jo Rivera" },
  SO: { src: "/people/so.svg", name: "Sam Okafor" },
  MA: { src: "/people/ma.svg", name: "Mia Andersson" },
  KD: { src: "/people/kd.svg", name: "Kai Duarte" },
  AC: { src: "/people/ac.svg", name: "Ana Costa" },
};

/** The photo, with the initials under it until it loads. */
function Face({ who }: { who: keyof typeof FACES }) {
  return (
    <>
      <AvatarImage src={FACES[who].src} alt={FACES[who].name} />
      <AvatarFallback>{who}</AvatarFallback>
    </>
  );
}

export default function AvatarDemo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-end gap-3">
        {(["xs", "sm", "default", "lg"] as const).map((s, n) => (
          <Avatar key={s} size={s}>
            <Face who={(["JR", "SO", "MA", "KD"] as const)[n]} />
            {s === "lg" && <AvatarBadge className="bg-ok" />}
          </Avatar>
        ))}
      </div>
      <AvatarGroup>
        {(["AC", "JR", "SO", "MA"] as const).map((i) => (
          <Avatar key={i}>
            <Face who={i} />
          </Avatar>
        ))}
        <AvatarGroupCount>+6</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}
