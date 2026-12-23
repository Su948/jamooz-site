import { kitImage, kitPath } from "@/lib/jmz902-metadata";
import type { Metadata } from "next";
import content from "@/content/jmz-902.json";

export const metadata: Metadata = {
  title: content.title,
  description: content.description,
  openGraph: {
    title: content.title,
    description: content.description,
    url: kitPath,
    siteName: "JAMOOZ",
    images: [{ url: kitImage, alt: content.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: content.title,
    description: content.description,
    images: [{ url: kitImage, alt: content.title }],
  },
  alternates: {
    canonical: "/products/jmz-902",
    languages: { en: "/products/jmz-902", de: "/de/products/jmz-902", it: "/it/products/jmz-902", "x-default": "/products/jmz-902" },
  },
};

import ProductDetailTemplate from "@/components/ProductDetailTemplate";
import type { ProductDetailConfig } from "@/lib/product-detail";

const kit: ProductDetailConfig = {
  slug: "jmz-902", model: "JMZ-902", category: "skin-care",
  name: "Red & Blue LED Spot Care Kit", eyebrow: "OEM / ODM Skin Care",
  description: "Three heart-shaped LED pods fit inside a pocket compact with a mirror. Each pod has its own button and emits red and blue light together.",
  seoDescription: content.description,
  badges: ["3 LED pods", "Built-in mirror", "Private label"],
  customPricing: true, moq: "MOQ 50 sets",
  leadTime: "Samples: about 7 days · 50 sets: 15 days · 500 sets: 20 days. Confirm timing for custom finishes and packaging.",
  gallery: [
  {
    "src": "/products/jmz-902/open.webp",
    "alt": "Silver heart-shaped compact with mirror and three JMZ-902 pods"
  },
  {
    "src": "/products/jmz-902/closed.webp",
    "alt": "Heart-shaped compact with the lid closed"
  },
  {
    "src": "/products/jmz-902/pods.webp",
    "alt": "Three individually operated LED pods"
  },
  {
    "src": "/products/jmz-902/button.webp",
    "alt": "Physical on and off button on the side of a pod"
  },
  {
    "src": "/products/jmz-902/window.webp",
    "alt": "Light window on the underside of a pod"
  },
  {
    "src": "/products/jmz-902/switch.webp",
    "alt": "Red and blue light emitting from a single pod"
  },
  {
    "src": "/products/jmz-902/cheek.webp",
    "alt": "Illustration of a pod held against the cheek"
  },
  {
    "src": "/products/jmz-902/mirror.webp",
    "alt": "Using the built-in mirror for placement"
  },
  {
    "src": "/products/jmz-902/compact.webp",
    "alt": "Handheld compact for scale"
  },
  {
    "src": "/products/jmz-902/set.webp",
    "alt": "Case and one pod shown side by side"
  },
  {
    "src": "/products/jmz-902/colors.webp",
    "alt": "Silver, champagne gold, soft pink and pearl white finish options"
  },
  {
    "src": "/products/jmz-902/box.webp",
    "alt": "Illustrative gift box and fitted tray"
  },
  {
    "src": "/products/jmz-902/dimensions.webp",
    "alt": "Dimensions of the compact and individual pod in millimeters"
  }
],
  featuresLabel:"Product highlights", featuresTitle:"Three independent pods in one mirrored compact",
  featuresIntro:"Use a single pod at a time or operate each one independently. Each pod has a dedicated side button and its own battery.",
  features:[
    {title:"Red and blue together",copy:"One short press turns on both colors. Press again to switch the pod off. There are no separate color settings to cycle through."},
    {title:"Compact with mirror",copy:"The mirror helps position the light window against the skin. Three fitted slots keep the pods together between uses."},
    {title:"Pocket-size design",copy:"Each heart-shaped pod measures 31.10 × 27.35 mm. The polished electroplated shell has a reflective finish."},
    {title:"Retail packaging",copy:"A set includes the compact, three pods, a gift box with a fitted tray and an instruction leaflet. Adhesive patches are not included."}
  ],
  specsIntro:"The diagram shows the compact and one LED pod. Retail box dimensions are listed separately below.",
  specs:[
    ["Model","JMZ-902"],["Contents","3 independent LED pods and 1 mirrored compact"],
    ["Light","Red and blue LEDs illuminate together"],
    ["Control","One physical side button per pod · press once for on, again for off"],
    ["Housing","Heart-shaped, glossy electroplated finish"],
    ["Pod","31.10 × 27.35 mm"],["Compact","89.36 × 79.25 × 28.94 mm"],["Retail box","122 × 118 × 40 mm"],
    ["Battery per pod","1 × CR1620 · 3.0 V · 70 mAh"],["Sample supply","Batteries included"],
    ["Bulk supply","No batteries included. Buyer supplies 3 × CR1620 per set."],
    ["Packaging","Gift box, fitted tray and instruction leaflet. No adhesive patches."]
  ].map(([item,value])=>({item,value,status:"Confirmed"})),
  customizationOptions:[
    {title:"Finish",copy:"Silver, champagne gold, soft pink, pearl white or a Pantone color."},
    {title:"Logo",copy:"Laser engraving, screen printing or UV printing."},
    {title:"Packaging",copy:"Custom boxes and multilingual instructions."},
    {title:"Sample review",copy:"Images are illustrative. Confirm the finish, packaging and custom minimums before production."}
  ],
  relatedLinks:[
    {href:"/products/jmz-901",eyebrow:"Scalp care",name:"JMZ-901 Rotating Scalp Massager",linkLabel:"View product"},
    {href:"/products/jmz-908",eyebrow:"Eye care",name:"JMZ-908 Eye Massager",linkLabel:"View product"}
  ],
  inquiryCopy:"Tell us your target market, order quantity, finish and packaging requirements for a sample or bulk quote."
};
export default function SpotCarePage() {
  return <ProductDetailTemplate product={kit} />;
}
