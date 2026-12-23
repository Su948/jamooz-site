import { productShare } from "@/lib/product-share";
import type { Metadata } from "next";
import { jmz903 } from "@/lib/preview-products/new-products";

export const metadata: Metadata = {
  title: "JMZ-903 Electric Cupping Massager with Heat & EMS | JAMOOZ",
  description: jmz903.seoDescription,
  ...productShare("/products/jmz-903"),
  alternates: { canonical: "/products/jmz-903" },
};

export { default } from "../../preview/products/jmz-903/page";
