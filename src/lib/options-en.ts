export type Choice = {
  label: string;
  value: string;
  colorA?: string;
  colorB?: string;
};

const colors: Choice[] = [
  { label: 'Warm Cream', value: 'Warm Cream', colorA: '#f6f1e8', colorB: '#e6ded2' },
  { label: 'Deep Navy', value: 'Deep Navy', colorA: '#10284a', colorB: '#07172b' },
  { label: 'Matte Black', value: 'Matte Black', colorA: '#191a1b', colorB: '#050607' },
  { label: 'Soft Silver', value: 'Soft Silver', colorA: '#f0efec', colorB: '#c8c8c4' },
];

const finishes = ['Premium Matte', 'Soft-touch Silicone', 'Metallic Pearl', 'Glossy Mirror'];
const nodes = ['Soft Silicone', 'Firm TPR Nodes', 'Hybrid Comfort Nodes'];
const branding = ["No logo", 'Laser Engraving', 'Silk-screen Print', 'Metal Badge'];
const packaging = ["Standard packaging", 'Luxury Gift Box', 'Kraft Box', 'Retail Window Box'];

export const options = { product: "Scalp massager", colors, finishes, nodes, branding, packaging };
