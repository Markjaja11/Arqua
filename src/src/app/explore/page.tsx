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
      <h1 className="text-2xl font-bold text-white mb-1">Explore</h1>
      <p className="text-slate-500 text-sm mb-5">Compare waters side by side</p>

      <div className="flex items-center gap-3 mb-4">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="flex-1 bg-slate-800/60 border border-slate-700/50 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
        >
          {sortOptions.map((o) => (
            <option key={o.key} value={o.key}>{o.label}</option>
          ))}
        </select>
        <button
          onClick={() => setThaiOnly(!thaiOnly)}
          className={`text-sm px-3 py-2 rounded-xl transition-all ${thaiOnly ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-slate-800 text-slate-400 border border-slate-700/50"}`}
        >
          🇹🇭 Thailand
        </button>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto scrollbar-hide -mx-4">
        <table className="min-w-full text-xs">
          <thead>
            <tr className="text-slate-500 border-b border-slate-800">
              <th className="text-left py-2 px-4 font-medium sticky left-0 bg-[#0A1628] z-10">Brand</th>
              <th className="text-center py-2 px-3 font-medium">pH</th>
              <th className="text-center py-2 px-3 font-medium">TDS</th>
              <th className="text-center py-2 px-3 font-medium">Type</th>
              <th className="text-center py-2 px-3 font-medium">Price</th>
              <th className="text-center py-2 px-3 font-medium">Origin</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((b) => (
              <tr key={b.id} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                <td className="py-2.5 px-4 font-medium text-white sticky left-0 bg-[#0A1628] z-10">
                  <a href={`/brand/${b.id}`} className="hover:text-sky-400 transition-colors">{b.brandName}</a>
                </td>
                <td className="text-center py-2.5 px-3">
                  <span className="text-sky-400">{b.pH}</span>
                  <span className="text-slate-600 block">{getpHLabel(b.pH)}</span>
                </td>
                <td className="text-center py-2.5 px-3">
                  <span className="text-cyan-400">{b.tds}</span>
                  <span className="text-slate-600 block">{getTDSCategory(b.tds)}</span>
                </td>
                <td className="text-center py-2.5 px-3 text-slate-400">{b.sourceType}</td>
                <td className="text-center py-2.5 px-3 text-emerald-400">${b.priceUsd500ml.toFixed(2)}</td>
                <td className="text-center py-2.5 px-3 text-slate-400">{b.country}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-slate-600 text-xs text-center mt-4">{sorted.length} waters listed</p>
    </div>
  );
}
