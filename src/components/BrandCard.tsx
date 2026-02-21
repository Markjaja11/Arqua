"use client";
import Link from "next/link";
import { WaterBrand, getTDSCategory, getpHLabel } from "@/types/water";
import WaterDropRating from "./WaterDropRating";

interface Props {
  brand: WaterBrand;
  rating?: number | null;
}

const sourceColors: Record<string, string> = {
  Spring: "bg-emerald-500/20 text-emerald-400",
  Mineral: "bg-amber-500/20 text-amber-400",
  Artesian: "bg-blue-500/20 text-blue-400",
  Purified: "bg-slate-500/20 text-slate-300",
  Volcanic: "bg-red-500/20 text-red-400",
  Glacial: "bg-cyan-500/20 text-cyan-400",
  Well: "bg-stone-500/20 text-stone-400",
};

export default function BrandCard({ brand, rating }: Props) {
  return (
    <Link href={`/brand/${brand.id}`}>
      <div className="bg-bg-surface backdrop-blur-sm border border-border-default rounded-2xl p-4 active:scale-[0.98] transition-all hover:border-sky-500/30">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-text-primary font-semibold text-lg leading-tight">{brand.brandName}</h3>
            <p className="text-text-tertiary text-sm">{brand.country}</p>
          </div>
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${sourceColors[brand.sourceType] || "bg-bg-tag text-text-tag"}`}>
            {brand.sourceType}
          </span>
        </div>

        <div className="flex gap-3 mt-3 text-xs text-text-tertiary">
          <div className="flex flex-col items-center bg-bg-inset rounded-lg px-3 py-1.5">
            <span className="text-sky-400 font-bold text-sm">{brand.pH}</span>
            <span>{getpHLabel(brand.pH)}</span>
          </div>
          <div className="flex flex-col items-center bg-bg-inset rounded-lg px-3 py-1.5">
            <span className="text-sky-400 font-bold text-sm">{brand.tds}</span>
            <span>{getTDSCategory(brand.tds)}</span>
          </div>
          <div className="flex flex-col items-center bg-bg-inset rounded-lg px-3 py-1.5">
            <span className="text-sky-400 font-bold text-sm">{brand.carbonation === "Sparkling" ? "✧" : "○"}</span>
            <span>{brand.carbonation}</span>
          </div>
          <div className="flex flex-col items-center bg-bg-inset rounded-lg px-3 py-1.5 ml-auto">
            <span className="text-emerald-400 font-bold text-sm">${brand.priceUsd500ml.toFixed(2)}</span>
            <span>500ml</span>
          </div>
        </div>

        {rating !== undefined && rating !== null && (
          <div className="mt-3 pt-3 border-t border-border-default flex items-center gap-2">
            <WaterDropRating value={Math.round(rating)} size="sm" readonly />
            <span className="text-text-tertiary text-xs">{rating.toFixed(1)}</span>
          </div>
        )}
      </div>
    </Link>
  );
}
