"use client";
import { useMemo, useState } from "react";
import { brands } from "@/data/brands";
import { getTDSCategory, getpHLabel } from "@/types/water";

type SortKey = "ph_low" | "ph_high" | "tds_low" | "tds_high" | "price_low" | "price_high" | "name";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "name", label: "Name A-Z" },
  { key: "ph_low", label: "pH Low → High" },
  { key: "ph_high", label: "pH High → Low" },
  { key: "tds_low", label: "TDS Low → High" },
  { key: "tds_high", label: "TDS High → Low" },
  { key: "price_low", label: "Price Low → High" },
  { key: "price_high", label: "Price High → Low" },
];

export default function ExplorePage() {
  const [sort, setSort] = useState<SortKey>("name");
  const [thaiOnly, setThaiOnly] = useState(false);

  const sorted = useMemo(() => {
    let list = [...brands];
    if (thaiOnly) list = list.filter((b) => b.availableInThailand);
    switch (sort) {
      case "ph_low": list.sort((a, b) => a.pH - b.pH); break;
      case "ph_high": list.sort((a, b) => b.pH - a.pH); break;
      case "tds_low": list.sort((a, b) => a.tds - b.tds); break;
      case "tds_high": list.sort((a, b) => b.tds - a.tds); break;
      case "price_low": list.sort((a, b) => a.priceUsd500ml - b.priceUsd500ml); break;
      case "price_high": list.sort((a, b) => b.priceUsd500ml - a.priceUsd500ml); break;
      default: list.sort((a, b) => a.brandName.localeCompare(b.brandName));
    }
    return list;
  }, [sort, thaiOnly]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-text-primary mb-1">Explore</h1>
      <p className="text-text-muted text-sm mb-5">Compare waters side by side</p>

      <div className="flex items-center gap-3 mb-4">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="flex-1 bg-bg-input border border-border-default rounded-xl px-3 py-2 text-sm text-text-primary focus:outline-none"
        >
          {sortOptions.map((o) => (
            <option key={o.key} value={o.key}>{o.label}</option>
          ))}
        </select>
        <button
          onClick={() => setThaiOnly(!thaiOnly)}
          className={`text-sm px-3 py-2 rounded-xl transition-all ${thaiOnly ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-bg-pill text-text-tertiary border border-border-default"}`}
        >
          🇹🇭 Thailand
        </button>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto scrollbar-hide -mx-4">
        <table className="min-w-full text-xs">
          <thead>
            <tr className="text-text-muted border-b border-border-strong">
              <th className="text-left py-2 px-4 font-medium sticky left-0 bg-bg-base z-10">Brand</th>
              <th className="text-center py-2 px-3 font-medium">pH</th>
              <th className="text-center py-2 px-3 font-medium">TDS</th>
              <th className="text-center py-2 px-3 font-medium">Type</th>
              <th className="text-center py-2 px-3 font-medium">Price</th>
              <th className="text-center py-2 px-3 font-medium">Origin</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((b) => (
              <tr key={b.id} className="border-b border-border-strong/50 hover:bg-bg-surface-alt">
                <td className="py-2.5 px-4 font-medium text-text-primary sticky left-0 bg-bg-base z-10">
                  <a href={`/brand/${b.id}`} className="hover:text-sky-400 transition-colors">{b.brandName}</a>
                </td>
                <td className="text-center py-2.5 px-3">
                  <span className="text-sky-400">{b.pH}</span>
                  <span className="text-text-faint block">{getpHLabel(b.pH)}</span>
                </td>
                <td className="text-center py-2.5 px-3">
                  <span className="text-cyan-400">{b.tds}</span>
                  <span className="text-text-faint block">{getTDSCategory(b.tds)}</span>
                </td>
                <td className="text-center py-2.5 px-3 text-text-tertiary">{b.sourceType}</td>
                <td className="text-center py-2.5 px-3 text-emerald-400">${b.priceUsd500ml.toFixed(2)}</td>
                <td className="text-center py-2.5 px-3 text-text-tertiary">{b.country}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-text-faint text-xs text-center mt-4">{sorted.length} waters listed</p>
    </div>
  );
}
