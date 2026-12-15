import { companyFacts } from "@/lib/company";

export type ProductJsonLdProps = {
  /** Manufacturer model number, used for both `sku` and `mpn`. */
  model: string;
  /** Published product name, without the model prefix. */
  name: string;
  /** Published product summary copy already shown on the page. */
  description: string;
  /** Root-relative paths of the product photography already published on the page. */
  images: readonly string[];
  /** Root-relative product page path, e.g. "/products/jmz-901". */
  path: string;
  /** Published USD price strings used to build an AggregateOffer. */
  quoteOnly?: boolean;
  prices?: readonly string[];
};

const absolute = (path: string) =>
  path.startsWith("http") ? path : `${companyFacts.website}${path}`;

const parseUsdPrice = (price: string) => {
  const match = price.match(/(?:US\$|\$)\s*([0-9]+(?:\.[0-9]+)?)/);
  return match ? Number(match[1]) : null;
};

/** Quote-only models have a public detail page but no published offer. */
export default function ProductJsonLd({
  model,
  name,
  description,
  images,
  path,
  quoteOnly = false,
  prices = [],
}: ProductJsonLdProps) {
  const priceValues = prices
    .map(parseUsdPrice)
    .filter((price): price is number => price !== null && Number.isFinite(price));


  const details = {
    "@context": "https://schema.org",
    name: `${model} ${name}`,
    description,
    image: images.map(absolute),
    url: absolute(path),
  };
  const product = quoteOnly ? {
    ...details,
    "@type": "ItemPage",
    identifier: model,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: companyFacts.brandName },
    potentialAction: {
      "@type": "AskAction",
      name: "Request a quote",
      target: absolute(path) + "#inquiry",
    },
  } : {
    ...details,
    "@type": "Product",
    sku: model,
    mpn: model,
    brand: { "@type": "Brand", name: companyFacts.brandName },
    ...(priceValues.length ? { offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: Math.min(...priceValues).toFixed(2),
      highPrice: Math.max(...priceValues).toFixed(2),
      offerCount: priceValues.length,
      url: absolute(path),
    } } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(product).replace(/</g, "\\u003c") }}
    />
  );
}
