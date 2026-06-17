export type Audience = "investor" | "partner" | "recruit";

export const audienceTaglines: Record<Audience, string> = {
  investor: "An overview of where this is going.",
  partner: "An overview of how we work together.",
  recruit: "An overview of why this is the best opportunity in solar.",
};

export const navLabels: Record<Audience, string> = {
  investor: "Investor",
  partner: "Partner",
  recruit: "Recruit",
};

export const coreSections = [
  { id: "thesis", label: "Thesis" },
  { id: "problem", label: "Problem" },
  { id: "hidden-cost", label: "Hidden Cost" },
  { id: "product", label: "Product" },
  { id: "structure", label: "Structure" },
  { id: "revenue", label: "Revenue" },
  { id: "market", label: "Market" },
  { id: "edge", label: "Edge" },
  { id: "leads", label: "Lead Engine" },
  { id: "built", label: "What's Built" },
  { id: "demo", label: "Demo" },
];

export const audienceSections: Record<Audience, { id: string; label: string }[]> = {
  investor: [
    { id: "vision", label: "Vision" },
    { id: "capital", label: "Capital" },
    { id: "conversation", label: "Let's Talk" },
  ],
  partner: [
    { id: "moat", label: "Moat" },
    { id: "volume", label: "Volume" },
    { id: "partnership", label: "Partnership" },
  ],
  recruit: [
    { id: "advantage", label: "Rep Advantage" },
    { id: "ev-channel", label: "EV Channel" },
    { id: "success", label: "Success" },
  ],
};
