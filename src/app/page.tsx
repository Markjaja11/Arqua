"use client";
import { useState, useMemo, useEffect } from "react";
import { brands } from "@/data/brands";
import BrandCard from "@/components/BrandCard";
import FilterPills from "@/components/FilterPills";
import ThemeToggle from "@/components/ThemeToggle";
import { getAverageRating } from "@/lib/storage";

const sourceFilters = ["All", "Spring", "Mineral", "Artesian", "Purified", "Volcanic"];
const regionFilters = ["All", "Thailand", "France", "Italy", "USA", "Other"];

export default function Home() {
  const [source, setSource] = useState("All");
  const [region, setRegion] = useState("All");
  const [search, setSearch] = useState("");
  const [ratings, setRatings] = useState<Record<number, number | null>>({});

  useEffect(() => {
    const r: Record<number, number | null> = {};
    brands.forEach((b) => (r[b.id] = getAverageRating(b.id)));
    setRatings(r);
  }, []);

  const filtered = useMemo(() => {
    return brands.filter((b) => {
      if (source !== "All" && b.sourceType !== source) return false;
      if (region !== "All") {
        if (region === "Other") {
          if (["Thailand", "France", "Italy", "USA"].includes(b.country)) return false;
        } else if (b.country !== region) return false;
      }
      if (search && !b.brandName.toLowerCase().includes(search.toLowerCase()) &&
          !b.productName.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [source, region, search]);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">
            <span className="text-sky-400">Arq</span>ua
          </h1>
          <p className="text-text-muted text-sm mt-0.5">Discover & rate water</p>
        </div>
        <ThemeToggle />
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search brands..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-bg-input border border-border-default rounded-xl pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/20"
        />
      </div>

      {/* Filters */}
      <div className="space-y-2 mb-6">
        <FilterPills options={sourceFilters} selected={source} onChange={setSource} />
        <FilterPills options={regionFilters} selected={region} onChange={setRegion} />
      </div>

      {/* Brand count */}
      <p className="text-text-muted text-xs mb-3">{filtered.length} water{filtered.length !== 1 ? "s" : ""} found</p>

      {/* Brand list */}
      <div className="space-y-3">
        {filtered.map((brand) => (
          <BrandCard key={brand.id} brand={brand} rating={ratings[brand.id]} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-text-muted">
            <p className="text-4xl mb-2">🔍</p>
            <p>No waters match your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
