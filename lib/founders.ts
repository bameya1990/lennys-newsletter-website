import foundersData from "@/data/founders.json";
import type { Founder } from "@/types/founder";

const founders = foundersData as Founder[];

export function getAllFounders(): Founder[] {
  return founders;
}

export function getFounderBySlug(slug: string): Founder | undefined {
  return founders.find((f) => f.slug === slug);
}
