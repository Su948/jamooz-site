import type { Metadata } from "next";
import NeckCatalog from "@/components/NeckCatalog";

export const metadata: Metadata = {
  title: 'Neck & Shoulder Massagers — Category Preview | JAMOOZ',
  robots: { index: false, follow: false },
};

export default function PreviewPage() {
  return <NeckCatalog />;
}
