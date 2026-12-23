import { productShare } from "@/lib/product-share";
import type { Metadata } from 'next';
import ProductDetailTemplate from '@/components/ProductDetailTemplate';
import { jmz727 } from '@/lib/october-products';

export const metadata: Metadata = {
  title:'JMZ-727 EMS & Near-Infrared Heated Waist Belt | JAMOOZ',
  description:jmz727.seoDescription,
  ...productShare("/products/jmz-727"),
  alternates:{canonical:'/products/jmz-727'},
};
export default function Page(){return <ProductDetailTemplate product={jmz727}/>;}
