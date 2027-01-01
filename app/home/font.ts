import { Nunito } from "next/font/google";

/*
  Julia's homepage font since 29 December. Free for business use, under the
  Open Font License. A custom one in the style of Ibrand, which we had no
  licence for, is being made.

  next/font puts the file on our own site when it builds, so a visitor's
  browser never asks Google for it.
*/
export const nunito = Nunito({ subsets: ["latin"], display: "swap", variable: "--font-nunito" });
