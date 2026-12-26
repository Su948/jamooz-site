import { coreAlternates } from "@/lib/core-alternates";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Custom Scalp Massager | Branding & Packaging | JAMOOZ",
  description:
    "Preview scalp massager colors, then choose a finish, massage head, custom logo method and packaging. Request a quote for your private label project.",
  alternates: coreAlternates("/custom"),
};

export default function CustomLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return children;
}
