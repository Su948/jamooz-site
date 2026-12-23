import { productShare } from "@/lib/product-share";
import type { Metadata } from 'next';
import ProductDetailTemplate from '@/components/ProductDetailTemplate';
import { jmzCspl003 } from '@/lib/october-products';

export const metadata: Metadata = {
  title:'JMZ-CSPL003 Mini Kneading Neck Massage Pillow | JAMOOZ',
  description:jmzCspl003.seoDescription,
  ...productShare("/products/jmz-cspl003"),
  alternates:{canonical:'/products/jmz-cspl003'},
};
export default function Page(){return <ProductDetailTemplate product={jmzCspl003}/>;}
