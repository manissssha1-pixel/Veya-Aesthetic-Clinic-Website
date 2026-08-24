export type TreatmentCategory = {
  name: string;
  summary: string;
  detail: string;
};

export const treatmentCategories: TreatmentCategory[] = [
  {
    name: "Skin Rejuvenation",
    summary: "For tone, radiance, and early signs of ageing.",
    detail:
      "Approaches that may help restore a fresher, more even-looking complexion, depending on your skin's needs and suitability.",
  },
  {
    name: "Acne & Acne-Scar Concerns",
    summary: "For active breakouts and the marks they leave behind.",
    detail:
      "Guidance on options that may improve the appearance of acne-related concerns over time, tailored to your skin's history.",
  },
  {
    name: "Skin Texture & Tone",
    summary: "For unevenness, roughness, and dullness.",
    detail:
      "Conversations about what could support smoother, more balanced-looking skin, without assuming one approach fits everyone.",
  },
  {
    name: "Preventative Aesthetic Care",
    summary: "For those who want to start early and stay ahead.",
    detail:
      "A longer-term view on maintaining skin health, discussed honestly — including when doing less is the right call.",
  },
];
