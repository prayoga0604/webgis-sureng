import {
  X,
  Home,
  Users,
  MapPin,
  Store,
  TrendingUp,
  Lock,
  ShieldCheck,
  LogOut,
  Building2,
} from "lucide-react";
import {
  type House,
  assistanceLabels,
  categoryLabels,
  buildingStatusLabels,
} from "../data/houses";

interface HouseDetailProps {
  house: House | null;
  onClose: () => void;
  isLoggedIn: boolean;
  onLoginRequest: () => void;
  onLogout: () => void;
}

// Simulated sensitive data — generated deterministically from house id
function getSensitiveData(house: House) {
  const seedNum = parseInt(house.id.replace("SR-", ""), 10);
  const nik = `3401${String(15 + seedNum).padStart(6, "0")}0${seedNum}${String(
    100 + seedNum * 7
  ).slice(-4)}`;
  const kk = `3401${String(20 + seedNum).padStart(6, "0")}0${seedNum}${String(
    200 + seedNum * 3
  ).slice(-4)}`;
  const dob = `19${60 + seedNum}-0${(seedNum % 9) + 1}-1${seedNum}`;
  return { nik, kk, dob };
}

export default function HouseDetail({
  house,
  onClose,
  isLoggedIn,
  onLoginRequest,
  onLogout,
}: HouseDetailProps) {
  if (!house) return null;

  const sensitive = getSensitiveData(house);

  return (
    <div className="absolute top-0 right-0 bottom-0 w-full sm:w-96 bg-white shadow-2xl z-[1500] flex flex-col animate-slide-in-right">
      {/* Header */}
      <div className="relative h-36 bg-gradient-to-br from-primary-700 to-primary-900 flex-shrink-0">
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/20 backdrop-blur text-white flex items-center justify-center hover:bg-white/30 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="absolute bottom-3 left-4 right-4">
          <div className="flex items-center gap-2 text-white/80 text-xs mb-1">
            <MapPin className="w-3.5 h-3.5" />
            {house.address}
          </div>
          <h2 className="text-xl font-bold text-white">Rumah {house.number}</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scroll-thin p-4 space-y-4">
        {/* Head of family */}
        <div className="bg-slate-50 rounded-xl p-4">
          <div className="text-xs text-slate-500 mb-1">Kepala Keluarga</div>
          <div className="text-base font-bold text-slate-800">{house.headOfFamily}</div>
          <div className="flex items-center gap-4 mt-3 text-sm">
            <div className="flex items-center gap-1.5 text-slate-600">
              <Users className="w-4 h-4 text-primary-600" />
              {house.familyMembers} anggota
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <Home className="w-4 h-4 text-primary-600" />
              {buildingStatusLabels[house.buildingStatus]}
            </div>
          </div>
        </div>

        {/* Category */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white border border-slate-200 rounded-xl p-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
              <Building2 className="w-3.5 h-3.5" />
              Kategori
            </div>
            <div className="text-sm font-semibold text-slate-800">
              {categoryLabels[house.category]}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
              <TrendingUp className="w-3.5 h-3.5" />
              Bantuan
            </div>
            <div className="text-sm font-semibold text-slate-800">
              {assistanceLabels[house.assistance]}
            </div>
          </div>
        </div>

        {house.category === "umkm" && house.businessName && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-2">
            <Store className="w-5 h-5 text-amber-600" />
            <div>
              <div className="text-xs text-amber-700">Usaha / UMKM</div>
              <div className="text-sm font-semibold text-amber-900">
                {house.businessName}
              </div>
            </div>
          </div>
        )}

        {/* Sensitive data section */}
        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <div className="bg-slate-800 px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-white text-sm font-medium">
              <Lock className="w-4 h-4" />
              Data Sensitif (UU PDP)
            </div>
            {isLoggedIn ? (
              <button
                onClick={onLogout}
                className="flex items-center gap-1 text-xs text-white/70 hover:text-white"
              >
                <LogOut className="w-3.5 h-3.5" />
                Keluar
              </button>
            ) : null}
          </div>

          {isLoggedIn ? (
            <div className="p-4 space-y-3 bg-white">
              <div>
                <div className="text-xs text-slate-500">NIK</div>
                <div className="text-sm font-mono font-semibold text-slate-800">
                  {sensitive.nik}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Nomor KK</div>
                <div className="text-sm font-mono font-semibold text-slate-800">
                  {sensitive.kk}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Tanggal Lahir KK</div>
                <div className="text-sm font-semibold text-slate-800">
                  {sensitive.dob}
                </div>
              </div>
              <div className="text-[11px] text-slate-400 bg-slate-50 rounded-lg px-3 py-2 flex items-start gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                Data sensitif hanya untuk keperluan administrasi Perangkat Desa.
              </div>
            </div>
          ) : (
            <div className="p-4 bg-white">
              <div className="space-y-2 mb-3">
                <div>
                  <div className="text-xs text-slate-500">NIK</div>
                  <div className="text-sm font-mono font-semibold text-slate-400 tracking-widest">
                    ••••••••••••••••
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Nomor KK</div>
                  <div className="text-sm font-mono font-semibold text-slate-400 tracking-widest">
                    ••••••••••••••••
                  </div>
                </div>
              </div>
              <button
                onClick={onLoginRequest}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-800 text-white text-sm font-medium hover:bg-slate-900 transition-colors"
              >
                <Lock className="w-4 h-4" />
                Login Perangkat Desa
              </button>
            </div>
          )}
        </div>

        {/* Coordinates */}
        <div className="text-xs text-slate-400 font-mono text-center pt-2">
          {house.lat.toFixed(5)}, {house.lng.toFixed(5)}
        </div>
      </div>
    </div>
  );
}
