const covers: Record<string, string> = {
  "/products/jmz-702": "/products/jmz-702/JMZ-702-02-hero.webp",
  "/products/jmz-706h": "/products/jmz-706h/01-hero.webp",
  "/products/jmz-706w": "/products/jmz-706w/01-hero.webp",
  "/products/jmz-722": "/products/jmz-722/01-hero.webp",
  "/products/jmz-723": "/products/jmz-723/01-hero.webp",
  "/products/jmz-727": "/products/jmz-727/01-hero.webp",
  "/products/jmz-729s": "/products/jmz-729s/01-hero.webp",
  "/products/jmz-801": "/products/jmz-801/01-hero.webp",
  "/products/jmz-802": "/products/jmz-802/01-hero.webp",
  "/products/jmz-807p": "/products/jmz-807p/01-hero.webp",
  "/products/jmz-818": "/products/jmz-818/01-hero.webp",
  "/products/jmz-901": "/products/jmz-901/01-hero.webp",
  "/products/jmz-902": "/products/jmz-902/open.webp",
  "/products/jmz-903": "/products/jmz-903/01-hero.webp",
  "/products/jmz-908": "/products/jmz-908/01-hero.webp",
  "/products/jmz-cspl002": "/products/jmz-cspl002/01-hero.webp",
  "/products/jmz-cspl003": "/products/jmz-cspl003/01-hero.webp",
  "/products/jmz-cspl005": "/products/jmz-cspl005/01-hero.webp",
  "/products/jmz-f002": "/products/jmz-f002/01-hero.webp",
  "/products/jmz-r006": "/products/jmz-r006/JMZ-R006-01-home-card.webp",
  "/products/jmz-v002": "/products/jmz-v002/01-hero.webp"
};

export function shareImage(path: string) {
  return covers[path] ? "https://www.jmz.global" + covers[path] : undefined;
}

export function productShare(path: string) {
  const image = shareImage(path);
  if (!image) return {};
  const images = [{ url: image, alt: "JAMOOZ " + path.split("/").pop()?.toUpperCase() }];
  return {
    alternates: {
      canonical: path,
      languages: { en: path, de: "/de" + path, it: "/it" + path, "x-default": path },
    },
    openGraph: { images, url: path, siteName: "JAMOOZ" },
    twitter: { card: "summary_large_image" as const, images },
  };
}
