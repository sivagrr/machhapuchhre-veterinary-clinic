import type { Metadata } from "next";
import CarePage from "@/components/care-page";

export const metadata: Metadata = { title: "Livestock Care | Machhapuchhre Veterinary Clinic" };

export default function LivestockCarePage() { return <CarePage category="livestock" />; }
