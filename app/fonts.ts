import { Geist_Mono, Instrument_Sans } from "next/font/google";

/* Shared by the root layout and global-error, which draws its own document. */
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const FONTS = `${instrument.variable} ${geistMono.variable}`;
