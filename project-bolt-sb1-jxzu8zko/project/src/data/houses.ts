export type HouseCategory = "residential" | "umkm";
export type Assistance = "none" | "pkh" | "blt" | "bpnt";

export interface House {
  id: string;
  number: string;
  headOfFamily: string;
  familyMembers: number;
  category: HouseCategory;
  businessName?: string;
  assistance: Assistance;
  lat: number;
  lng: number;
  address: string;
  buildingStatus: "permanent" | "semi-permanent" | "improvement";
  photo: string;
}

// Coordinates centered on Padukuhan Sureng I, Kalurahan Tepus, Gunungkidul
// Tepus is approximately at -8.158, 110.626
export const MAP_CENTER: [number, number] = [-8.1585, 110.6265];
export const MAP_ZOOM = 17;

export const houses: House[] = [
  {
    id: "SR-01",
    number: "A-01",
    headOfFamily: "Bpk. Ahmad Sutrisno",
    familyMembers: 5,
    category: "residential",
    assistance: "none",
    lat: -8.1583,
    lng: 110.6261,
    address: "Dusun Sureng I RT 01, Tepus",
    buildingStatus: "permanent",
    photo: "",
  },
  {
    id: "SR-02",
    number: "A-02",
    headOfFamily: "Bpk. Slamet Riyadi",
    familyMembers: 4,
    category: "residential",
    assistance: "pkh",
    lat: -8.1587,
    lng: 110.6266,
    address: "Dusun Sureng I RT 01, Tepus",
    buildingStatus: "semi-permanent",
    photo: "",
  },
  {
    id: "SR-03",
    number: "B-01",
    headOfFamily: "Ibu Siti Aminah",
    familyMembers: 6,
    category: "umkm",
    businessName: "Warung Mbro Siti",
    assistance: "none",
    lat: -8.1589,
    lng: 110.6269,
    address: "Dusun Sureng I RT 02, Tepus",
    buildingStatus: "permanent",
    photo: "",
  },
  {
    id: "SR-04",
    number: "B-02",
    headOfFamily: "Bpk. Joko Widodo",
    familyMembers: 3,
    category: "residential",
    assistance: "blt",
    lat: -8.1591,
    lng: 110.6264,
    address: "Dusun Sureng I RT 02, Tepus",
    buildingStatus: "improvement",
    photo: "",
  },
  {
    id: "SR-05",
    number: "C-01",
    headOfFamily: "Bpk. Bambang Pamungkas",
    familyMembers: 7,
    category: "residential",
    assistance: "bpnt",
    lat: -8.1582,
    lng: 110.6271,
    address: "Dusun Sureng I RT 03, Tepus",
    buildingStatus: "permanent",
    photo: "",
  },
  {
    id: "SR-06",
    number: "C-02",
    headOfFamily: "Ibu Endang Susilowati",
    familyMembers: 4,
    category: "umkm",
    businessName: "Kripik Tempe Endang",
    assistance: "none",
    lat: -8.1580,
    lng: 110.6267,
    address: "Dusun Sureng I RT 03, Tepus",
    buildingStatus: "permanent",
    photo: "",
  },
  {
    id: "SR-07",
    number: "D-01",
    headOfFamily: "Bpk. Suharso",
    familyMembers: 5,
    category: "residential",
    assistance: "pkh",
    lat: -8.1586,
    lng: 110.6275,
    address: "Dusun Sureng I RT 04, Tepus",
    buildingStatus: "semi-permanent",
    photo: "",
  },
  {
    id: "SR-08",
    number: "D-02",
    headOfFamily: "Ibu Rahmawati",
    familyMembers: 3,
    category: "umkm",
    businessName: "Toko Kelontong Rahma",
    assistance: "blt",
    lat: -8.1590,
    lng: 110.6278,
    address: "Dusun Sureng I RT 04, Tepus",
    buildingStatus: "permanent",
    photo: "",
  },
];

export const assistanceLabels: Record<Assistance, string> = {
  none: "Tidak Ada",
  pkh: "PKH (Program Keluarga Harapan)",
  blt: "BLT Dana Desa",
  bpnt: "BPNT (Bantuan Pangan)",
};

export const categoryLabels: Record<HouseCategory, string> = {
  residential: "Rumah Tinggal",
  umkm: "UMKM / Usaha",
};

export const buildingStatusLabels: Record<House["buildingStatus"], string> = {
  permanent: "Permanen",
  "semi-permanent": "Semi-Permanen",
  improvement: "Dalam Perbaikan",
};
