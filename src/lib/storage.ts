import { TastingNote } from "@/types/water";

const RATINGS_KEY = "arqua_ratings";

export function getRatings(): TastingNote[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(RATINGS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveRating(note: TastingNote): void {
  const all = getRatings();
  const idx = all.findIndex((n) => n.id === note.id);
  if (idx >= 0) all[idx] = note;
  else all.push(note);
  localStorage.setItem(RATINGS_KEY, JSON.stringify(all));
}

export function getRatingsForBrand(brandId: number): TastingNote[] {
  return getRatings().filter((n) => n.brandId === brandId);
}

export function getAverageRating(brandId: number): number | null {
  const ratings = getRatingsForBrand(brandId);
  if (ratings.length === 0) return null;
  return ratings.reduce((sum, r) => sum + r.overallRating, 0) / ratings.length;
}
