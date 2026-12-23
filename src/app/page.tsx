import { coreAlternates } from "@/lib/core-alternates";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Massage Device Manufacturer & OEM/ODM Supplier | JAMOOZ",
  alternates: coreAlternates("/"),
};

export { default } from "./preview/page";
