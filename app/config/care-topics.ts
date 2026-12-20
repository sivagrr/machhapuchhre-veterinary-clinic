export type CareCategory = "pets" | "livestock";

export type CareTopic = {
  title: string;
  description: string;
  symbol: string;
  category: CareCategory;
};

/** Conversation starters, not a published list of clinic services. */
export const careTopics: CareTopic[] = [
  { title: "General checkup", description: "Discuss a new concern or a routine visit.", symbol: "✚", category: "pets" },
  { title: "Vaccination", description: "Review prevention and health records.", symbol: "✳", category: "pets" },
  { title: "Treatment", description: "Explain symptoms and discuss next steps.", symbol: "✦", category: "pets" },
  { title: "Diagnostics", description: "Ask which tests may help.", symbol: "⌕", category: "pets" },
  { title: "Dental care", description: "Talk about teeth and oral health.", symbol: "♡", category: "pets" },
  { title: "Grooming", description: "Ask about skin, coat, and hygiene.", symbol: "✂", category: "pets" },
  { title: "Parasite control", description: "Discuss fleas, ticks, and worms.", symbol: "◎", category: "pets" },
  { title: "Urgent concerns", description: "Contact a local veterinarian directly.", symbol: "+", category: "pets" },
  { title: "Cow health", description: "Describe changes in appetite or movement.", symbol: "♧", category: "livestock" },
  { title: "Buffalo health", description: "Prepare observations before a visit.", symbol: "♧", category: "livestock" },
  { title: "Goats & sheep", description: "Discuss everyday herd concerns.", symbol: "♧", category: "livestock" },
  { title: "Preventive care", description: "Review records and care routines.", symbol: "✳", category: "livestock" },
  { title: "Parasite control", description: "Ask about prevention options.", symbol: "◎", category: "livestock" },
  { title: "Farm visits", description: "Availability to be confirmed by the clinic.", symbol: "⌂", category: "livestock" },
];
