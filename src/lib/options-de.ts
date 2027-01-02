export type Choice = {
  label: string;
  value: string;
  colorA?: string;
  colorB?: string;
};

const colors: Choice[] = [
  { label: "Cremeweiß", value: "Cremeweiß", colorA: '#f6f1e8', colorB: '#e6ded2' },
  { label: "Dunkles Marineblau", value: "Dunkles Marineblau", colorA: '#10284a', colorB: '#07172b' },
  { label: "Mattschwarz", value: "Mattschwarz", colorA: '#191a1b', colorB: '#050607' },
  { label: "Silber", value: "Silber", colorA: '#f0efec', colorB: '#c8c8c4' },
];

const finishes = ["Hochwertige matte Oberfläche", "Soft-Touch Silikon", "Metallic-Perlmutt", "Spiegelglanz"];
const nodes = ["Weichsilikon", "Feste TPR-Massageköpfe", "Hybrid-Komfortmassageköpfe"];
const branding = ["Ohne Logo", "Lasergravur", "Seidensiebdruck", "Metallplakette"];
const packaging = ["Standardverpackung", "Hochwertige Geschenkbox", "Kraftkarton", "Verkaufsbox mit Sichtfenster"];

export const options = { product: "Kopfhautmassagegerät", colors, finishes, nodes, branding, packaging };
