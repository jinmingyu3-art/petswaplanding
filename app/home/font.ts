import { existsSync } from "node:fs";
import { join } from "node:path";

/*
  Ibrand, the headline font in Julia's design.

  Its file says it is by Alfin Weniardi and restricts embedding, and nobody
  has confirmed we hold a web licence, so public/fonts/ibrand.ttf is
  gitignored and headlines fall back to the system font without it. Once the
  licence is confirmed, take it out of .gitignore and commit it.
*/
export function headlineFontCss(): string | null {
  if (!existsSync(join(process.cwd(), "public", "fonts", "ibrand.ttf"))) return null;
  return '@font-face{font-family:"Ibrand";src:url("/fonts/ibrand.ttf") format("truetype");font-weight:400 700;font-display:swap}';
}
