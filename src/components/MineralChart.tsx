"use client";
import { MineralProfile } from "@/types/water";

interface Props {
  minerals: MineralProfile;
}

const mineralLabels: { key: keyof MineralProfile; label: string; max: number }[] = [
  { key: "calcium", label: "Ca", max: 350 },
  { key: "magnesium", label: "Mg", max: 110 },
  { key: "sodium", label: "Na", max: 120 },
  { key: "potassium", label: "K", max: 12 },
  { key: "bicarbonate", label: "HCO₃", max: 1820 },
  { key: "silica", label: "SiO₂", max: 100 },
];

export default function MineralChart({ minerals }: Props) {
  const hasAny = mineralLabels.some((m) => minerals[m.key] > 0);
  if (!hasAny) return <p className="text-text-muted text-sm italic">Mineral data not available</p>;

  return (
    <div className="space-y-2">
      {mineralLabels.map((m) => {
        const val = minerals[m.key];
        if (val === 0) return null;
        const pct = Math.min((val / m.max) * 100, 100);
        return (
          <div key={m.key} className="flex items-center gap-2">
            <span className="text-text-tertiary text-xs w-10 text-right font-mono">{m.label}</span>
            <div className="flex-1 bg-bg-bar-track rounded-full h-2.5 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-text-tag text-xs w-14 font-mono">{val} mg/L</span>
          </div>
        );
      })}
    </div>
  );
}
