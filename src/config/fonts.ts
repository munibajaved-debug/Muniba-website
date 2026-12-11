/**
 * PROVISIONAL typefaces. Swap these two imports once the client's brand
 * fonts are confirmed. Components never reference a font by name: they use
 * the `font-display` / `font-sans` utilities, which read the CSS variables
 * set here (see src/styles/theme.css).
 *
 * For licensed (non-Google) fonts, place the files in /public/fonts and
 * switch to `next/font/local`.
 */
import { Manrope, Source_Serif_4 } from "next/font/google";

export const fontDisplay = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-display-family",
  display: "swap",
  style: ["normal", "italic"],
});

export const fontSans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans-family",
  display: "swap",
});

export const fontVariables = `${fontDisplay.variable} ${fontSans.variable}`;
