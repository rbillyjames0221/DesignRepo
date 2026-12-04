export type UXGuidance = {
  use: string;
  reason: string;
  accessibility: string;
  avoid: string;
};
export type UIRecipe = {
  id: string;
  title: string;
  description: string;
  category: string;
  kind: "Component" | "Pattern" | "Template";
  tags: string[];
  markup: string;
  css: string;
  segment?: string;
  ux?: UXGuidance;
};
