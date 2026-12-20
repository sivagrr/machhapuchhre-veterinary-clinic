import type { Metadata } from "next";
import CarePage from "@/components/care-page";

export const metadata: Metadata = { title: "Pet Care | Machhapuchhre Veterinary Clinic" };

export default function PetCarePage() { return <CarePage category="pets" />; }
