"use client";
import { useEffect, useState } from "react";
import { getRatings } from "@/lib/storage";
import { getBrandById } from "@/data/brands";
import { TastingNote } from "@/types/water";
import WaterDropRating from "@/components/WaterDropRating";

export default function ProfilePage() {
  const [ratings, setRatings] = useState<TastingNote[]>([]);

  useEffect(() => {
    setRatings(getRatings());
  }, []);

  const totalRatings = ratings.length;
  const avgOverall = totalRatings > 0
    ? ratings.reduce((s, r) => s + r.overallRating, 0) / totalRatings
    : 0;
  const uniqueBrands = new Set(ratings.map((r) => r.brandId)).size;

  const topRated = [...ratings].sort((a, b) => b.overallRating - a.overallRating).slice(0, 5);

  return (
    <div>
      <h1 className="text-2xl font-bold text-text-primary mb-1">Profile</h1>
      <p className="text-text-muted text-sm mb-6">Your water journey</p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-bg-surface rounded-xl p-4 text-center">
          <p className="text-sky-400 font-bold text-2xl">{totalRatings}</p>
          <p className="text-text-muted text-xs mt-1">Ratings</p>
        </div>
        <div className="bg-bg-surface rounded-xl p-4 text-center">
          <p className="text-sky-400 font-bold text-2xl">{uniqueBrands}</p>
          <p className="text-text-muted text-xs mt-1">Brands Tried</p>
        </div>
        <div className="bg-bg-surface rounded-xl p-4 text-center">
          <p className="text-sky-400 font-bold text-2xl">{avgOverall > 0 ? avgOverall.toFixed(1) : "—"}</p>
          <p className="text-text-muted text-xs mt-1">Avg Rating</p>
        </div>
      </div>

      {/* Achievement */}
      <div className="bg-gradient-to-r from-sky-500/10 to-cyan-500/10 border border-sky-500/20 rounded-xl p-4 mb-6">
        <p className="text-text-primary font-medium text-sm">
          {totalRatings === 0 && "Start your water journey! Rate your first water."}
          {totalRatings > 0 && totalRatings < 5 && `Water Explorer — ${5 - totalRatings} more ratings to Connoisseur!`}
          {totalRatings >= 5 && totalRatings < 15 && `Water Connoisseur — ${15 - totalRatings} more to Sommelier!`}
          {totalRatings >= 15 && "Water Sommelier — You have refined taste!"}
        </p>
        <div className="w-full bg-bg-bar-track rounded-full h-1.5 mt-2">
          <div
            className="bg-sky-400 h-full rounded-full transition-all"
            style={{ width: `${Math.min((totalRatings / 15) * 100, 100)}%` }}
          />
        </div>
      </div>

      {/* Top Rated */}
      {topRated.length > 0 && (
        <div>
          <h3 className="text-text-primary font-medium text-sm mb-3">Your Top Rated</h3>
          <div className="space-y-2">
            {topRated.map((r) => {
              const brand = getBrandById(r.brandId);
              return (
                <a key={r.id} href={`/brand/${r.brandId}`} className="flex items-center justify-between bg-bg-surface-alt rounded-xl p-3 hover:bg-bg-surface transition-colors">
                  <div>
                    <p className="text-text-primary text-sm font-medium">{brand?.brandName || "Unknown"}</p>
                    <p className="text-text-muted text-xs">{r.tastedDate}</p>
                  </div>
                  <WaterDropRating value={r.overallRating} size="sm" readonly />
                </a>
              );
            })}
          </div>
        </div>
      )}

      {totalRatings === 0 && (
        <div className="text-center py-12">
          <p className="text-4xl mb-3">💧</p>
          <p className="text-text-tertiary">No ratings yet</p>
          <a href="/" className="text-sky-400 text-sm mt-2 inline-block hover:underline">Browse waters to get started</a>
        </div>
      )}
    </div>
  );
}
