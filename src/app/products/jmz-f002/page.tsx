import { productShare } from "@/lib/product-share";
import type { Metadata } from "next";
import ProductDetailTemplate from "@/components/ProductDetailTemplate";
import { jmzF002 } from "@/lib/preview-products/november-products";

export const metadata: Metadata = {
  title: "JMZ-F002 4-in-1 Pulse Stretch Waist Belt | JAMOOZ",
  description: jmzF002.seoDescription,
  ...productShare("/products/jmz-f002"),
  alternates: { canonical: "/products/jmz-f002" },
};

export default function Page() {
  return <ProductDetailTemplate product={jmzF002} />;
}
