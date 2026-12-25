"use client";

import { motion } from "motion/react";

import type { Picture } from "@/lib/pro";

import { Calm } from "./motion";

/* How far each of the five leans, and how far it stands from the middle, in parts of its own width. */
const HAND = [
  { x: "-124%", y: "15%", rotate: -14 },
  { x: "-64%", y: "4%", rotate: -7 },
  { x: "0%", y: "0%", rotate: 0 },
  { x: "64%", y: "4%", rotate: 7 },
  { x: "124%", y: "15%", rotate: 14 },
];

/** Five screens held like a hand of cards. It opens once, when it comes into view. It is only for the eye, so nothing in it is a link. */
export function HomeFan({ pictures }: { pictures: Picture[] }) {
  return (
    <Calm>
      <motion.div aria-hidden className="relative mx-auto aspect-[1/2] w-[clamp(92px,24vw,150px)]" initial="closed" whileInView="open" viewport={{ once: true, amount: 0.6 }}>
        {pictures.map((picture, n) => (
          <motion.div
            key={picture.src}
            className="absolute inset-0 overflow-hidden rounded-[18px] border border-line bg-fill shadow-float sm:rounded-[22px]"
            /* The middle one is in front. */
            style={{ zIndex: 2 - Math.abs(n - 2) }}
            variants={{ closed: { x: "0%", y: "0%", rotate: 0 }, open: HAND[n] }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size */}
            <img src={picture.src} width={picture.width} height={picture.height} alt="" loading="lazy" decoding="async" className="block h-auto w-full" />
          </motion.div>
        ))}
      </motion.div>
    </Calm>
  );
}
