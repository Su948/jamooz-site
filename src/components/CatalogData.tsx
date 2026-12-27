import "./catalog-theme.css";
import JsonLd from "./JsonLd";
import { companyFacts } from "@/lib/company";

type Entry = {
  model: string;
  name: string;
  slug: string;
  price?: string;
  specs: readonly { item: string; value: string }[];
};

export default function CatalogData({ path, name, models, questions }: {
  path: string;
  name: string;
  models: Entry[];
  questions: readonly (readonly [string, string])[];
}) {
  const url = companyFacts.website + path;
  const list = {
    "@type": "ItemList", "@id": url + "#models", name,
    numberOfItems: models.length,
    itemListElement: models.map(({ model, name, slug, price, specs }, index) => {
      const productUrl = companyFacts.website + "/products/" + slug;
      const range = price?.match(/([\d.]+)\s*[–-]\s*([\d.]+)/);
      const properties = [{item:"Standard minimum order", value:"50 units"}, ...specs];
      return {
        "@type": "ListItem", position: index + 1,
        item: {
          "@type": "Product", name: model + " " + name, model, sku: model,
          url: productUrl, brand: {"@type":"Brand", name:"JAMOOZ"},
          additionalProperty: properties.map(({ item, value }) => ({
            "@type": "PropertyValue", name: item, value,
          })),
          ...(range && { offers: {
            "@type": "AggregateOffer", priceCurrency: "USD", url: productUrl,
            lowPrice: range[1], highPrice: range[2],
            eligibleQuantity: { "@type": "QuantitativeValue", minValue: 50, unitCode: "H87" },
          }}),
        },
      };
    }),
  };
  return <JsonLd data={{ "@context":"https://schema.org", "@graph":[
    { "@type":"CollectionPage", "@id":url, url, name, mainEntity:list, hasPart:{"@id":url+"#faq"} },
    { "@type":"FAQPage", "@id":url+"#faq", url:url+"#faq",
      mainEntity:questions.map(([question, text])=>({
        "@type":"Question", name:question, acceptedAnswer:{"@type":"Answer", text},
      })),
    },
  ] }} />;
}
