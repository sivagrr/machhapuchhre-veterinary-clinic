type ServiceArtKind = "checkup" | "vaccination" | "treatment" | "diagnostics" | "dental" | "grooming" | "parasite" | "urgent" | "farm-animals" | "pharmacy" | "pet-food";

export function serviceArtForTitle(title: string): ServiceArtKind | undefined {
  if (/consultation|checkup/i.test(title)) return "checkup";
  if (/vaccin|preventive/i.test(title)) return "vaccination";
  if (/diagnostic|test/i.test(title)) return "diagnostics";
  if (/dental/i.test(title)) return "dental";
  if (/groom/i.test(title)) return "grooming";
  if (/parasite/i.test(title)) return "parasite";
  if (/urgent/i.test(title)) return "urgent";
  if (/treatment/i.test(title)) return "treatment";
  if (/farm animals|poultry/i.test(title)) return "farm-animals";
  if (/pharmacy/i.test(title)) return "pharmacy";
  if (/pet food|supplies/i.test(title)) return "pet-food";
  return undefined;
}

export function ServiceArtIcon({ kind }: { kind: ServiceArtKind }) {
  return <span className={`service-art-icon service-art-icon-${kind}`} aria-hidden="true" />;
}
