import { Instrument_Serif, JetBrains_Mono } from "next/font/google";

export const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
});

export const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
