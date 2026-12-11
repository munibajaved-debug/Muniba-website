/**
 * Typefaces matched to the reference design: Newsreader (display serif),
 * Hanken Grotesk (body/UI) and Caveat (handwritten notes only).
 * Components use the font-display / font-sans / font-hand utilities.
 */
import { Caveat, Hanken_Grotesk, Newsreader } from "next/font/google";

export const fontDisplay = Newsreader({
  subsets: ["latin"],
  variable: "--font-display-family",
  display: "swap",
  style: ["normal", "italic"],
});

export const fontSans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans-family",
  display: "swap",
});

export const fontHand = Caveat({
  subsets: ["latin"],
  variable: "--font-hand-family",
  display: "swap",
});

export const fontVariables = `${fontDisplay.variable} ${fontSans.variable} ${fontHand.variable}`;
