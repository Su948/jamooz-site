import { productShare } from "@/lib/product-share";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JMZ-702 Heated Vibration Egg Massage Chair | JAMOOZ",
  description: "Explore the JMZ-702 compact egg massage chair with adjustable heating, two vibration modes and OEM/ODM options.",
  ...productShare("/products/jmz-702"),
  alternates: { canonical: "/products/jmz-702" },
};

export { default } from "../../preview/products/jmz-702/page";
