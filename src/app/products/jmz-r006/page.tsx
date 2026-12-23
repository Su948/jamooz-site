import { productShare } from "@/lib/product-share";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JMZ-R006 3D Kneading Neck & Shoulder Massager | JAMOOZ",
  description: "Explore the JMZ-R006 rechargeable U-shaped neck and shoulder massager with heating, 3D kneading and OEM/ODM options.",
  ...productShare("/products/jmz-r006"),
  alternates: { canonical: "/products/jmz-r006" },
};

export { default } from "../../preview/products/jmz-r006/page";
