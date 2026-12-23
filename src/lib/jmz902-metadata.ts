export const kitPath = "/products/jmz-902";
export const kitImage = "https://www.jmz.global/products/jmz-902/open.webp";

export function kitPageDetails(language: "de" | "it", description: string, url: string) {
  return {
    identifier: "JMZ-902",
    description,
    image: kitImage,
    publisher: { "@type": "Organization", name: "JAMOOZ" },
    potentialAction: {
      "@type": "AskAction",
      name: language === "de" ? "Angebot anfordern" : "Richiedi un preventivo",
      target: url + "#inquiry",
    },
  };
}
