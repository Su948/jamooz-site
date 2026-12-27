import { coreAlternates } from "@/lib/core-alternates";
import type { Metadata } from 'next';
import NeckCategoryPreview from '@/components/NeckCatalog';

export const metadata: Metadata = {
  title: 'Neck & Shoulder Massager Manufacturer | JAMOOZ',
  description: 'Browse nine wholesale neck and shoulder massagers from 50 units per model. See published unit prices, custom packaging minimums and OEM/ODM options.',
  alternates: coreAlternates('/products/neck-shoulder-massagers'),
  openGraph: {
    title: 'Neck & Shoulder Massager Manufacturer | JAMOOZ',
    description: 'Compare wearable kneading and massage pillow designs for wholesale, private label and OEM/ODM projects.',
    url: '/products/neck-shoulder-massagers',
    type: 'website',
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'JAMOOZ massage devices — OEM/ODM and private label' }],
  },
};

export default function NeckShoulderMassagersPage() {
  return <NeckCategoryPreview showPreviewNotice={false} />;
}
