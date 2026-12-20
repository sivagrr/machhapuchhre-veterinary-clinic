import Link from "next/link";

export function PublicPageHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  const nepali: Record<string, string> = {
    "Animals we care for": "हामीले हेरचाह गर्ने जनावरहरू",
    "Ask us at the counter": "औषधि र सामानबारे सोध्नुहोस्",
    "Meet our team": "हाम्रो टोली",
    "Around the clinic": "क्लिनिक वरपर",
    "Useful notes before a visit": "भेटअघि उपयोगी सुझाव",
    "Vaccination guide": "खोपसम्बन्धी जानकारी",
  };
  return <header className="public-page-header"><div className="shell"><nav className="care-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav><p className="section-overline">{eyebrow}</p><h1>{title}</h1>{nepali[title] && <p className="public-page-nepali" lang="ne">{nepali[title]}</p>}<p>{description}</p></div></header>;
}
