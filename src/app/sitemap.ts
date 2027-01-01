import { usbPost } from "@/lib/usb-guide";
import germanRoutes from '@/lib/german-routes.json';
import { neckPost } from "@/lib/neck-guide";
import type { MetadataRoute } from "next";
import { companyFacts } from "@/lib/company";

/**
 * Recency per product page. Bumped when a page's content changes; chrome-only
 * or layout-only edits leave it as it was.
 */
const productLastModified: Record<string, string> = {
  "jmz-723": "2026-10-24",
  "jmz-cspl003": "2026-12-15",
  "jmz-727": "2026-12-15",
  "jmz-818": "2026-12-15",
  "jmz-729s": "2026-10-24",
  "jmz-902": "2026-12-23",
  "jmz-908": "2026-12-15",
  "jmz-802": "2026-11-11",
  "jmz-903": "2026-11-24",
  "jmz-807p": "2026-10-24",
  "jmz-706w": "2026-10-24",
  "jmz-901": "2026-12-18",
  "jmz-706h": "2026-10-24",
  "jmz-722": "2026-10-24",
  "jmz-801": "2026-10-24",
  "jmz-cspl002": "2026-11-26",
  "jmz-cspl005": "2026-12-15",
  "jmz-f002": "2026-12-15",
  "jmz-v002": "2026-10-28",
};

const defaultProductLastModified = "2026-10-24";

export default function sitemap(): MetadataRoute.Sitemap {
  const indexablePages: MetadataRoute.Sitemap = [
    { url: `${companyFacts.website}/guides/private-label-massager-moq`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${companyFacts.website}/privacy`, lastModified: "2026-10-24", changeFrequency: "yearly", priority: 0.2 },
    {
      url: companyFacts.website,
      lastModified: "2026-10-24",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${companyFacts.website}/about`,
      lastModified: "2026-09-02",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${companyFacts.website}/custom`,
      lastModified: "2026-10-24",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${companyFacts.website}/oem-odm`,
      lastModified: "2026-11-07",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${companyFacts.website}/products`,
      lastModified: "2026-10-24",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${companyFacts.website}/products/neck-shoulder-massagers`,
      lastModified: "2026-11-24",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${companyFacts.website}/products/scalp-massagers`,
      lastModified: "2026-10-24",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${companyFacts.website}/products/cupping-gua-sha`,
      lastModified: "2026-11-24",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${companyFacts.website}/guides/ems-vs-vibration-scalp-massager`,
      lastModified: "2026-10-13",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${companyFacts.website}/guides/choose-scalp-massager-supplier`,
      lastModified: "2026-10-13",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${companyFacts.website}/guides/factory-audit-checklist`,
      lastModified: "2026-11-24",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${companyFacts.website}/blog/${neckPost.slug}`,
      lastModified: neckPost.modifiedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${companyFacts.website}/blog/${usbPost.slug}`,
      lastModified: usbPost.publishedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${companyFacts.website}/blog`,
      lastModified: usbPost.publishedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${companyFacts.website}/blog/red-light-ems-scalp-massager-applicator-b2b-sourcing-guide`,
      lastModified: "2026-12-18",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${companyFacts.website}/guides/neck-shoulder-massager-selection`,
      lastModified: "2026-11-26",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${companyFacts.website}/cases`,
      lastModified: "2026-12-24",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${companyFacts.website}/cases/east-asia-jmz-706h-private-label-oem`,
      lastModified: "2026-12-24",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...["jmz-702", "jmz-r006", "jmz-729s", "jmz-902", "jmz-908", "jmz-802", "jmz-903", "jmz-807p", "jmz-706w", "jmz-706h", "jmz-901", "jmz-722", "jmz-801", "jmz-cspl002", "jmz-723", "jmz-cspl003", "jmz-727", "jmz-818", "jmz-cspl005", "jmz-f002", "jmz-v002"].map((slug) => ({
      url: `${companyFacts.website}/products/${slug}`,
      lastModified: productLastModified[slug] ?? defaultProductLastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  const localized = germanRoutes.map(route => {
    const en = companyFacts.website + (route === '/contact' ? '/rfq' : route);
    const de = companyFacts.website + '/de' + route.replace(/\/$/, '');
    const it = companyFacts.website + '/it' + route.replace(/\/$/, '');
    // Only pair indexable, equivalent pages. /rfq is noindex and
    // the English certificate destination is an About-page section.
    const languages: Record<string, string> = route === '/contact' || route === '/certifications'
      ? { de, it }
      : { en, de, it, 'x-default': en };
    // Both localized homepages gained new product and certificate links.
    const lastModified = route === '/' ? '2026-12-15' : undefined;
    return { en, de, it, lastModified, alternates: { languages } };
  });
  return [
    ...indexablePages.map(page => {
      const pair = localized.find(entry => entry.en.replace(/\/$/, '') === page.url.replace(/\/$/, ''));
      return pair ? { ...page, alternates: pair.alternates } : page;
    }),
    ...localized.map(({ it, alternates, lastModified }) => ({ url: it, alternates, lastModified })),
    ...localized.map(({ de, alternates, lastModified }) => ({ url: de, alternates, lastModified })),
  ];
}
