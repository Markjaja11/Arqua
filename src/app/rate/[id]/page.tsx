"use client";
import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getBrandById } from "@/data/brands";
import WaterDropRating from "@/components/WaterDropRating";
import { saveRating } from "@/lib/storage";
import { AftertasteType, TastingNote } from "@/types/water";

const aftertasteOptions: AftertasteType[] = ["Light", "Noticeable", "Strong", "Metallic", "Mineral"];

export default function RatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const brand = getBrandById(Number(id));

  const [sweetness, setSweetness] = useState(3);
  const [smoothness, setSmoothness] = useState(3);
  const [crispness, setCrispness] = useState(3);
  const [mineralTaste, setMineralTaste] = useState(3);
  const [aftertaste, setAftertaste] = useState<AftertasteType>("Light");
  const [overall, setOverall] = useState(3);
  const [notes, setNotes] = useState("");
  const [tester, setTester] = useState("");

  if (!brand) {
    return <div className="text-center py-20 text-text-muted">Brand not found</div>;
  }

  const handleSubmit = () => {
    const note: TastingNote = {
      id: `${brand.id}-${Date.now()}`,
      brandId: brand.id,
      sweetness,
      smoothness,
      crispness,
      mineralTaste,
      aftertaste,
      overallRating: overall,
      personalNotes: notes,
      tastedDate: new Date().toISOString().split("T")[0],
      testerName: tester || "Anonymous",
    };
    saveRating(note);
    router.push(`/brand/${brand.id}`);
  };

  return (
    <div>
      <Link href={`/brand/${brand.id}`} className="inline-flex items-center gap-1 text-text-tertiary text-sm mb-4 hover:text-text-primary">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        {brand.brandName}
      </Link>

      <h1 className="text-xl font-bold text-text-primary mb-6">Rate {brand.brandName}</h1>

      <div className="space-y-6">
        {/* Overall */}
        <div>
          <label className="block text-text-primary font-medium text-sm mb-2">Overall Rating</label>
          <WaterDropRating value={overall} onChange={setOverall} size="lg" />
        </div>

        {/* Taste dimensions */}
        {[
          { label: "Sweetness", value: sweetness, set: setSweetness },
          { label: "Smoothness", value: smoothness, set: setSmoothness },
          { label: "Crispness", value: crispness, set: setCrispness },
          { label: "Mineral Taste", value: mineralTaste, set: setMineralTaste },
        ].map((dim) => (
          <div key={dim.label}>
            <label className="block text-text-tag text-sm mb-2">{dim.label}</label>
            <WaterDropRating value={dim.value} onChange={dim.set} size="md" />
          </div>
        ))}

        {/* Aftertaste */}
        <div>
          <label className="block text-text-tag text-sm mb-2">Aftertaste</label>
          <div className="flex flex-wrap gap-2">
            {aftertasteOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setAftertaste(opt)}
                className={`text-sm px-3 py-1.5 rounded-full transition-all ${
                  aftertaste === opt
                    ? "bg-sky-500 text-white"
                    : "bg-bg-pill text-text-tertiary"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Tester name */}
        <div>
          <label className="block text-text-tag text-sm mb-2">Your Name</label>
          <input
            type="text"
            value={tester}
            onChange={(e) => setTester(e.target.value)}
            placeholder="Anonymous"
            className="w-full bg-bg-input border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-sky-500/50"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-text-tag text-sm mb-2">Personal Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="How does this water make you feel?"
            className="w-full bg-bg-input border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-sky-500/50 resize-none"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 rounded-xl transition-colors active:scale-[0.98]"
        >
          Save Rating
        </button>
      </div>
    </div>
  );
}
