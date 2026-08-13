import { useState, useMemo, useCallback } from "react";
import {
  Map as MapIcon,
  Satellite,
  QrCode,
  Menu,
  X,
  Home,
  Info,
  ShieldCheck,
} from "lucide-react";
import MapView from "./components/MapView";
import StatsPanel from "./components/StatsPanel";
import SearchBar from "./components/SearchBar";
import FilterBar, { type FilterType } from "./components/FilterBar";
import HouseList from "./components/HouseList";
import HouseDetail from "./components/HouseDetail";
import QRModal from "./components/QRModal";
import LoginModal from "./components/LoginModal";
import { houses as allHouses } from "./data/houses";

const SITE_URL =
  typeof window !== "undefined" ? window.location.origin : "https://sureng-webgis.example";

export default function App() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [basemap, setBasemap] = useState<"street" | "satellite">("satellite");
  const [qrOpen, setQrOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id);
    setSidebarOpen(false);
  }, []);

  const filteredHouses = useMemo(() => {
    return allHouses.filter((h) => {
      const matchesSearch =
        !search ||
        h.headOfFamily.toLowerCase().includes(search.toLowerCase()) ||
        h.number.toLowerCase().includes(search.toLowerCase()) ||
        h.id.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "umkm" && h.category === "umkm") ||
        (filter === "assisted" && h.assistance !== "none");

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const counts = useMemo(
    () => ({
      all: allHouses.length,
      umkm: allHouses.filter((h) => h.category === "umkm").length,
      assisted: allHouses.filter((h) => h.assistance !== "none").length,
    }),
    []
  );

  const selectedHouse = allHouses.find((h) => h.id === selectedId) ?? null;

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-50 overflow-hidden">
      {/* Top Bar */}
      <header className="flex-shrink-0 bg-white border-b border-slate-200 z-[1000] relative">
        <div className="flex items-center gap-3 px-4 h-14">
          <button
            onClick={() => setSidebarOpen((s) => !s)}
            className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center flex-shrink-0 shadow-sm">
              <MapIcon className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-bold text-slate-800 leading-tight truncate">
                WebGIS Sureng I
              </h1>
              <p className="text-[11px] text-slate-500 leading-tight truncate">
                Kalurahan Tepus, Gunungkidul
              </p>
            </div>
          </div>

          <div className="flex-1" />

          {/* Basemap toggle */}
          <div className="hidden sm:flex items-center bg-slate-100 rounded-lg p-0.5">
            <button
              onClick={() => setBasemap("street")}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all ${
                basemap === "street"
                  ? "bg-white text-primary-700 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              Peta
            </button>
            <button
              onClick={() => setBasemap("satellite")}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all ${
                basemap === "satellite"
                  ? "bg-white text-primary-700 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              <Satellite className="w-3.5 h-3.5" />
              Satelit
            </button>
          </div>

          <button
            onClick={() => setInfoOpen(true)}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors"
            title="Info"
          >
            <Info className="w-5 h-5" />
          </button>

          <button
            onClick={() => setQrOpen(true)}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
            title="QR Code"
          >
            <QrCode className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 flex relative overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          } absolute lg:relative z-[1200] lg:z-auto inset-y-0 left-0 w-full sm:w-80 lg:w-80 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300 ease-out`}
        >
          {/* Stats */}
          <div className="p-4 border-b border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-slate-800">Statistik Padukuhan</h2>
              <span className="text-[10px] bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full font-medium">
                Sureng I
              </span>
            </div>
            <StatsPanel filterCounts={counts} />
          </div>

          {/* Search + filter + list */}
          <div className="flex-1 overflow-y-auto scroll-thin p-4 space-y-3">
            <SearchBar value={search} onChange={setSearch} />
            <FilterBar active={filter} onChange={setFilter} counts={counts} />
            <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wide pt-1">
              {filteredHouses.length} Rumah
            </div>
            <HouseList
              houses={filteredHouses}
              selectedId={selectedId}
              onSelect={handleSelect}
            />
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-slate-100 bg-slate-50">
            <button
              onClick={() => (isLoggedIn ? setIsLoggedIn(false) : setLoginOpen(true))}
              className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                isLoggedIn
                  ? "bg-primary-50 text-primary-700"
                  : "bg-slate-800 text-white hover:bg-slate-900"
              }`}
            >
              {isLoggedIn ? (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  Mode Perangkat Desa Aktif
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  Login Perangkat Desa
                </>
              )}
            </button>
            <p className="text-[10px] text-slate-400 text-center mt-2 leading-relaxed">
              Data dilindungi UU No. 27/2022 (UU PDP)
            </p>
          </div>
        </aside>

        {/* Backdrop for mobile sidebar */}
        {sidebarOpen && (
          <div
            className="lg:hidden absolute inset-0 bg-black/30 z-[1100]"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Map */}
        <main className="flex-1 relative">
          <MapView
            houses={filteredHouses}
            selectedId={selectedId}
            onSelect={handleSelect}
            basemap={basemap}
          />

          {/* Mobile basemap toggle */}
          <div className="sm:hidden absolute top-3 left-3 z-[500]">
            <button
              onClick={() => setBasemap((b) => (b === "street" ? "satellite" : "street"))}
              className="px-3 py-2 rounded-lg bg-white shadow-md text-xs font-medium flex items-center gap-1.5 text-slate-700"
            >
              {basemap === "street" ? (
                <>
                  <Satellite className="w-3.5 h-3.5" /> Satelit
                </>
              ) : (
                <>
                  <MapIcon className="w-3.5 h-3.5" /> Peta
                </>
              )}
            </button>
          </div>

          {/* Attribution badge */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 z-[400] pointer-events-none">
            <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] text-slate-500 shadow-sm font-medium">
              Padukuhan Sureng I • Kalurahan Tepus • Gunungkidul
            </div>
          </div>
        </main>

        {/* House detail panel */}
        <HouseDetail
          house={selectedHouse}
          onClose={() => setSelectedId(null)}
          isLoggedIn={isLoggedIn}
          onLoginRequest={() => setLoginOpen(true)}
          onLogout={() => setIsLoggedIn(false)}
        />
      </div>

      {/* Modals */}
      <QRModal open={qrOpen} onClose={() => setQrOpen(false)} url={SITE_URL} />
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onLogin={() => {
          setIsLoggedIn(true);
          setLoginOpen(false);
        }}
      />

      {/* Info modal */}
      {infoOpen && (
        <div
          className="fixed inset-0 z-[2000] bg-black/60 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setInfoOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl animate-slide-in-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
                  <Home className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Tentang WebGIS</h2>
                  <p className="text-xs text-slate-500">Padukuhan Sureng I, Tepus</p>
                </div>
              </div>
              <button
                onClick={() => setInfoOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              <p>
                Sistem Informasi Geografis (WebGIS) ini menampilkan data rumah dan
                keluarga di Padukuhan Sureng I, Kalurahan Tepus, Kabupaten Gunungkidul.
              </p>
              <p>
                Peta interaktif memungkinkan warga mencari rumah, melihat kategori
                (perumahan/UMKM), dan mengetahui penerima bantuan desa.
              </p>
              <div className="bg-primary-50 rounded-lg p-3 text-xs text-primary-800">
                <strong className="font-semibold">Privasi & UU PDP:</strong> Data
                sensitif (NIK, Nomor KK) hanya dapat diakses oleh Perangkat Desa melalui
                login khusus. Tampilan publik hanya menampilkan informasi non-sensitif.
              </div>
              <p className="text-xs text-slate-400">
                Data saat ini merupakan data contoh (mock data) untuk demonstrasi.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
