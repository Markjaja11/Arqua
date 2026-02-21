"use client";
import { useState } from "react";

interface Props {
  value: number;
  onChange?: (v: number) => void;
  size?: "sm" | "md" | "lg";
  readonly?: boolean;
}

const sizes = { sm: 20, md: 28, lg: 36 };

export default function WaterDropRating({ value, onChange, size = "md", readonly = false }: Props) {
  const [hover, setHover] = useState(0);
  const px = sizes[size];

  return (
    <div className="flex gap-1 items-center">
      {[1, 2, 3, 4, 5].map((i) => {
        const active = i <= (hover || value);
        return (
          <button
            key={i}
            type="button"
            disabled={readonly}
            onClick={() => onChange?.(i)}
            onMouseEnter={() => !readonly && setHover(i)}
            onMouseLeave={() => setHover(0)}
            className="transition-transform active:scale-90 disabled:cursor-default"
          >
            <svg width={px} height={px} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C12 2 5 10 5 15a7 7 0 0014 0c0-5-7-13-7-13z"
                fill={active ? "#0EA5E9" : "var(--color-drop-inactive-fill)"}
                stroke={active ? "#38BDF8" : "var(--color-drop-inactive-stroke)"}
                strokeWidth="1.5"
              />
              {active && (
                <ellipse cx="9.5" cy="14" rx="1.5" ry="2" fill="#BAE6FD" opacity="0.5" />
              )}
            </svg>
          </button>
        );
      })}
    </div>
  );
}
