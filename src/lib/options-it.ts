export type Choice = {
  label: string;
  value: string;
  colorA?: string;
  colorB?: string;
};

const colors: Choice[] = [
  { label: "Crema calda", value: "Crema calda", colorA: '#f6f1e8', colorB: '#e6ded2' },
  { label: "Blu navy", value: "Blu navy", colorA: '#10284a', colorB: '#07172b' },
  { label: "Nero opaco", value: "Nero opaco", colorA: '#191a1b', colorB: '#050607' },
  { label: "Argento morbido", value: "Argento morbido", colorA: '#f0efec', colorB: '#c8c8c4' },
];

const finishes = ["Opaco premium", "Silicone soft touch", "Perlato metallizzato", "Specchio lucido"];
const nodes = ["Silicone morbido", "Testine rigide in TPR", "Testine ibride"];
const branding = ["Senza logo", "Incisione laser", "Serigrafia", "Badge in metallo"];
const packaging = ["Confezione standard", "Scatola regalo di lusso", "Carta kraft", "Scatola con finestra"];

export const options = { product: "Massaggiatore per il cuoio capelluto", colors, finishes, nodes, branding, packaging };
