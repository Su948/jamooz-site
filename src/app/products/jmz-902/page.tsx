import type { Metadata } from "next";
import content from "@/content/jmz-902.json";

export const metadata: Metadata = {
  title: content.title,
  description: content.description,
  alternates: {
    canonical: "/products/jmz-902",
    languages: { en: "/products/jmz-902", de: "/de/products/jmz-902", it: "/it/products/jmz-902", "x-default": "/products/jmz-902" },
  },
};

export default function SpotCarePage() {
  return <div dangerouslySetInnerHTML={{ __html: content.markup }} />;
}
