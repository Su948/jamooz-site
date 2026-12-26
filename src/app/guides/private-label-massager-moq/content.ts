export const options = [
  [300, "Custom corrugated box", "Specify the box size and print layout."],
  [500, "Device logo", "Ask about silk-screen printing or laser engraving for your model."],
  [500, "Printed retail color box", "Send CMYK artwork for print review."],
  [500, "Custom housing color", "Provide a Pantone reference. Minimum 500 units per custom color."],
] as const;

export const checklist = [
  "Model / SKU and destination market",
  "Quantity per housing color and Pantone color reference",
  "Logo artwork, placement and process (silk-screen printing or laser engraving)",
  "Retail box type, artwork status and printed language",
  "Accessories and instruction manual language",
  "Target delivery date and sample approval requirements",
];

export const faq = [
  {
    question: "What can you customize at 50, 300 or 500 massagers?",
    answer: "JAMOOZ standard orders start at 50 units of one model. At 300 units, you can customize the corrugated box. At 500 units, you can also add a device logo, a printed retail color box and one custom housing color.",
  },
  {
    question: "What can I combine in one order?",
    answer: "The same 500 massagers can carry your logo and one custom housing color, with both a printed retail color box and a custom corrugated box. Each custom housing color requires 500 units of that color.",
  },
  {
    question: "How do I calculate the minimum for several customization options?",
    answer: "For one model in one color, use the highest minimum among your selected options. A logo requires 500 units and a custom corrugated box requires 300, so an order of 500 units qualifies for both.",
  },
  {
    question: "What should I send JAMOOZ for an OEM/ODM packaging quote?",
    answer: "Send the model, destination market, quantity per color, Pantone references if available, logo artwork and placement, marking method, box type, artwork status, retail box language, accessories, manual language, delivery target and sample approval requirements.",
  },
] as const;
