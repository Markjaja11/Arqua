export interface WaterBrand {
  id: number;
  brandName: string;
  productName: string;
  country: string;
  sourceType: SourceType;
  sourceLocation: string;
  pH: number;
  tds: number;
  minerals: MineralProfile;
  carbonation: "Still" | "Sparkling";
  bottleSizes: number[];
  bottleMaterial: string[];
  priceUsd500ml: number;
  availableInThailand: boolean;
  website: string;
  notes: string;
}

export type SourceType =
  | "Spring"
  | "Mineral"
  | "Artesian"
  | "Purified"
  | "Volcanic"
  | "Glacial"
  | "Well";

export interface MineralProfile {
  calcium: number;
  magnesium: number;
  sodium: number;
  potassium: number;
  bicarbonate: number;
  silica: number;
  sulfate: number;
  chloride: number;
  fluoride: number;
  nitrate: number;
}

export interface TastingNote {
  id: string;
  brandId: number;
  sweetness: number;
  smoothness: number;
  crispness: number;
  mineralTaste: number;
  aftertaste: AftertasteType;
  overallRating: number;
  personalNotes: string;
  tastedDate: string;
  testerName: string;
}

export type AftertasteType =
  | "Light"
  | "Noticeable"
  | "Strong"
  | "Metallic"
  | "Mineral";

export type TasteProfile =
  | "Crisp"
  | "Smooth"
  | "Mineral"
  | "Sweet"
  | "Flat"
  | "Clean"
  | "Earthy"
  | "Silky";

export type TDSCategory =
  | "Super Low"
  | "Low"
  | "Medium"
  | "High"
  | "Very High";

export function getTDSCategory(tds: number): TDSCategory {
  if (tds < 50) return "Super Low";
  if (tds <= 250) return "Low";
  if (tds <= 800) return "Medium";
  if (tds <= 1500) return "High";
  return "Very High";
}

export function getpHLabel(pH: number): string {
  if (pH < 6.5) return "Acidic";
  if (pH <= 7.5) return "Neutral";
  return "Alkaline";
}
