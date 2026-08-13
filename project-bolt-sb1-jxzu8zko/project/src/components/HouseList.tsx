import { Home, X, ChevronRight } from "lucide-react";
import { type House, categoryLabels, assistanceLabels } from "../data/houses";

interface HouseListProps {
  houses: House[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function HouseList({ houses, selectedId, onSelect }: HouseListProps) {
  if (houses.length === 0) {
    return (
      <div className="text-center py-8 text-sm text-slate-400">
        <Home className="w-8 h-8 mx-auto mb-2 opacity-40" />
        Tidak ada rumah ditemukan
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {houses.map((h) => {
        const isActive = h.id === selectedId;
        return (
          <button
            key={h.id}
            onClick={() => onSelect(h.id)}
            className={`w-full text-left p-3 rounded-xl border transition-all flex items-center gap-3 ${
              isActive
                ? "border-primary-400 bg-primary-50 shadow-sm"
                : "border-slate-200 bg-white hover:border-primary-200 hover:bg-slate-50"
            }`}
          >
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                h.category === "umkm"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-primary-100 text-primary-700"
              }`}
            >
              <Home className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-800">{h.number}</span>
                {h.assistance !== "none" && (
                  <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full font-medium">
                    Bantuan
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-600 truncate">{h.headOfFamily}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {categoryLabels[h.category]} • {h.familyMembers} jiwa
              </div>
            </div>
            <ChevronRight
              className={`w-4 h-4 flex-shrink-0 ${
                isActive ? "text-primary-600" : "text-slate-300"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
