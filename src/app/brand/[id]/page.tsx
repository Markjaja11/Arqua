"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { getBrandById } from "@/data/brands";
import { getTDSCategory, getpHLabel } from "@/types/water";
import MineralChart from "@/components/MineralChart";
import WaterDropRating from "@/components/WaterDropRating";
import { getRatingsForBrand } from "@/lib/storage";
import { TastingNote } from "@/types/water";

export default function BrandDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const brand = getBrandById(Number(id));
  const [notes, setNotes] = useState<TastingNote[]>([]);

  useEffect(() => {
    if (brand) setNotes(getRatingsForBrand(brand.id));
  }, [brand]);

  if (!brand) {
    return <div className="text-center py-20 text-text-muted">Brand not found</div>;
  }

  const avgRating = notes.length > 0
    ? notes.reduce((s, n) => s + n.overallRating, 0) / notes.length
    : null;

  return (
    <div>
      {/* Back button */}
      <Link href="/" className="inline-flex items-center gap-1 text-text-tertiary text-sm mb-4 hover:text-text-primary transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </Link>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">{brand.brandName}</h1>
            <p className="text-text-tertiary text-sm mt-1">{brand.productName}</p>
          </div>
          {avgRating && (
            <div className="text-right">
              <WaterDropRating value={Math.round(avgRating)} size="sm" readonly />
              <p className="text-text-muted text-xs mt-1">{notes.length} rating{notes.length !== 1 ? "s" : ""}</p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          <span className="text-xs bg-bg-tag text-text-tag px-2.5 py-1 rounded-full">{brand.country}</span>
          <span className="text-xs bg-sky-500/20 text-sky-400 px-2.5 py-1 rounded-full">{brand.sourceType}</span>
          <span className="text-xs bg-bg-tag text-text-tag px-2.5 py-1 rounded-full">{brand.carbonation}</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-bg-surface rounded-xl p-3 text-center">
          <p className="text-sky-400 font-bold text-lg">{brand.pH}</p>
          <p className="text-text-muted text-xs">{getpHLabel(brand.pH)}</p>
        </div>
        <div className="bg-bg-surface rounded-xl p-3 text-center">
          <p className="text-sky-400 font-bold text-lg">{brand.tds}</p>
          <p className="text-text-muted text-xs">TDS ({getTDSCategory(brand.tds)})</p>
        </div>
        <div className="bg-bg-surface rounded-xl p-3 text-center">
          <p className="text-emerald-400 font-bold text-lg">${brand.priceUsd500ml.toFixed(2)}</p>
          <p className="text-text-muted text-xs">per 500ml</p>
        </div>
      </div>

      {/* Source */}
      {brand.sourceLocation && (
        <div className="bg-bg-surface-alt rounded-xl p-4 mb-6">
          <h3 className="text-text-primary font-medium text-sm mb-1">Source</h3>
          <p className="text-text-tertiary text-sm">{brand.sourceLocation}</p>
          {brand.notes && <p className="text-text-muted text-xs mt-2 italic">{brand.notes}</p>}
        </div>
      )}

      {/* Mineral Profile */}
      <div className="mb-6">
        <h3 className="text-text-primary font-medium text-sm mb-3">Mineral Profile</h3>
        <MineralChart minerals={brand.minerals} />
      </div>

      {/* Bottle Info */}
      <div className="bg-bg-surface-alt rounded-xl p-4 mb-6">
        <h3 className="text-text-primary font-medium text-sm mb-2">Available Sizes</h3>
        <div className="flex flex-wrap gap-2">
          {brand.bottleSizes.map((s) => (
            <span key={s} className="text-xs bg-bg-tag-subtle text-text-tag px-2 py-1 rounded-lg">{s}ml</span>
          ))}
        </div>
        <p className="text-text-muted text-xs mt-2">Materials: {brand.bottleMaterial.join(", ")}</p>
        {brand.availableInThailand && (
          <p className="text-emerald-400 text-xs mt-1">Available in Thailand</p>
        )}
      </div>

      {/* Rate Button */}
      <Link
        href={`/rate/${brand.id}`}
        className="block w-full bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 rounded-xl text-center transition-colors active:scale-[0.98]"
      >
        Rate This Water
      </Link>

      {/* Tasting Notes */}
      {notes.length > 0 && (
        <div className="mt-6">
          <h3 className="text-text-primary font-medium text-sm mb-3">Your Tasting Notes</h3>
          <div className="space-y-3">
            {notes.map((note) => (
              <div key={note.id} className="bg-bg-surface-alt rounded-xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <WaterDropRating value={note.overallRating} size="sm" readonly />
                  <span className="text-text-muted text-xs">{note.tastedDate}</span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-xs text-text-tertiary mb-2">
                  <div>Sweet: {note.sweetness}/5</div>
                  <div>Smooth: {note.smoothness}/5</div>
                  <div>Crisp: {note.crispness}/5</div>
                  <div>Mineral: {note.mineralTaste}/5</div>
                </div>
                {note.personalNotes && <p className="text-text-tag text-sm">{note.personalNotes}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
