import { Home, Store, Users, TrendingUp } from "lucide-react";
import { houses, categoryLabels } from "../data/houses";

interface StatsPanelProps {
  filterCounts: { all: number; umkm: number; assisted: number };
}

export default function StatsPanel({ filterCounts }: StatsPanelProps) {
  const totalPopulation = houses.reduce((s, h) => s + h.familyMembers, 0);
  const umkmCount = houses.filter((h) => h.category === "umkm").length;
  const assistedCount = houses.filter((h) => h.assistance !== "none").length;

  const stats = [
    {
      label: "Total Rumah",
      value: filterCounts.all,
      icon: Home,
      color: "bg-primary-50 text-primary-700",
    },
    {
      label: "Total Penduduk",
      value: totalPopulation,
      icon: Users,
      color: "bg-sky-50 text-sky-700",
    },
    {
      label: "Rumah UMKM",
      value: umkmCount,
      icon: Store,
      color: "bg-amber-50 text-amber-700",
    },
    {
      label: "Penerima Bantuan",
      value: assistedCount,
      icon: TrendingUp,
      color: "bg-red-50 text-red-700",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-white rounded-xl border border-slate-200 p-3 flex items-center gap-3 hover:shadow-sm transition-shadow"
        >
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.color}`}>
            <s.icon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-lg font-bold text-slate-800 leading-none">{s.value}</div>
            <div className="text-[11px] text-slate-500 mt-1 truncate">{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
