import { Filter } from "lucide-react";

export type FilterType = "all" | "umkm" | "assisted";

interface FilterBarProps {
  active: FilterType;
  onChange: (f: FilterType) => void;
  counts: { all: number; umkm: number; assisted: number };
}

const filters: { key: FilterType; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "umkm", label: "UMKM" },
  { key: "assisted", label: "Bantuan" },
];

export default function FilterBar({ active, onChange, counts }: FilterBarProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto scroll-thin pb-1">
      <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
      {filters.map((f) => {
        const isActive = active === f.key;
        const count = counts[f.key];
        return (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              isActive
                ? "bg-primary-600 text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:border-primary-300"
            }`}
          >
            {f.label}
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                isActive ? "bg-white/20" : "bg-slate-100 text-slate-500"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
