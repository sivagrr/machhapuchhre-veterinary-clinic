export type ArticleSection = { heading: string; paragraphs: string[] };
export type Article = {
  slug: string;
  title: string;
  category: "Visit planning" | "Records" | "Observation" | "Clinic updates";
  summary: string;
  coverImage?: string;
  sections: ArticleSection[];
};

/** Editorial website guides. Clinical articles need clinic review before publication. */
export const articles: Article[] = [
  {
    slug: "prepare-for-a-veterinary-visit",
    title: "Prepare for a veterinary visit",
    category: "Visit planning",
    summary: "A simple way to gather the details you may want to discuss at the clinic.",
    sections: [
      { heading: "Start with the change", paragraphs: ["Write down what seems different from the animal's usual routine. A short description in your own words is enough to begin the conversation.", "If you can, note when you first noticed the change and whether it has stayed the same or changed since then."] },
      { heading: "Bring what you already have", paragraphs: ["Keep previous health records, medication names, and relevant photographs together. You do not need to create a perfect history; the goal is to make existing information easy to find."] },
      { heading: "Keep questions close", paragraphs: ["Before the visit, list the questions you most want answered. The visit planner on this site can help you organize them, but it does not send a booking request."] },
    ],
  },
  {
    slug: "keep-animal-records-together",
    title: "Keep your animal's records together",
    category: "Records",
    summary: "Organize documents so they are easy to bring to a future visit.",
    sections: [
      { heading: "Make one place for documents", paragraphs: ["Choose a folder, notebook, or secure digital location for reports and other records. Use a simple name for each animal so records do not get mixed together."] },
      { heading: "Add dates and context", paragraphs: ["When you save a record, include its date and a short note about why it matters. If you care for several animals, include the animal's name on each file or page."] },
      { heading: "Share carefully", paragraphs: ["Health records may contain personal information. Bring or share them with the clinic through a channel the clinic confirms. This website does not currently collect or store medical records."] },
    ],
  },
  {
    slug: "describe-a-change-clearly",
    title: "Describe a change clearly",
    category: "Observation",
    summary: "Turn the things you notice at home or on the farm into a useful conversation.",
    sections: [
      { heading: "Compare with the usual routine", paragraphs: ["Think about the animal's normal appetite, movement, energy, and behaviour. Describe what is different, without worrying about finding a medical term for it."] },
      { heading: "Use a rough timeline", paragraphs: ["A note such as “first noticed yesterday morning” can be more useful than trying to remember exact times later. Add any changes you notice while waiting to speak with a veterinarian."] },
      { heading: "Know when to seek help directly", paragraphs: ["This website is not monitored for urgent concerns. If you believe an animal needs immediate help, contact a local veterinarian directly rather than using the visit planner."] },
    ],
  },
];

export function getArticle(slug: string) { return articles.find((article) => article.slug === slug); }
