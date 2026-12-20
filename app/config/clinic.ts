/** Publish contact and service details only after the clinic confirms them. */
export const clinic = {
  name: "Machhapuchhre Veterinary Clinic",
  tagline: "Care for the animals in your life.",
  location: "Jarebar, Pokhara 33700, Nepal" as string | null,
  phone: "984-6434115" as string | null,
  email: null as string | null,
  openingHours: [
    { day: "Sunday", hours: "7 AM – 7 PM" },
    { day: "Monday", hours: "7 AM – 7 PM" },
    { day: "Tuesday", hours: "7 AM – 7 PM" },
    { day: "Wednesday", hours: "7 AM – 7 PM" },
    { day: "Thursday", hours: "7 AM – 7 PM" },
    { day: "Friday", hours: "7 AM – 7 PM" },
    { day: "Saturday", hours: "9 AM – 5 PM" },
  ],
  emergencyPhone: null as string | null,
  mapUrl: "https://maps.app.goo.gl/gpzMPPQf3kGUpKn69",
  mapEmbedUrl: "https://www.google.com/maps?q=28.2120583%2C83.9675735&z=17&output=embed" as string | null,
  socialLinks: [] as { label: string; url: string }[],
};
