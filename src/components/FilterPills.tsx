"use client";

interface Props {
  options: string[];
  selected: string;
  onChange: (v: string) => void;
}

export default function FilterPills({ options, selected, onChange }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt === selected ? "All" : opt)}
          className={`whitespace-nowrap text-sm px-4 py-1.5 rounded-full transition-all ${
            opt === selected
              ? "bg-sky-500 text-white font-medium"
              : "bg-bg-pill text-text-tertiary hover:bg-bg-pill-hover"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
