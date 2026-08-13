import { useEffect, useRef } from "react";
import L from "leaflet";
import { MAP_CENTER, MAP_ZOOM, type House } from "../data/houses";

interface MapViewProps {
  houses: House[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  basemap: "street" | "satellite";
}

const streetUrl =
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const streetAttrib =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const satUrl =
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
const satAttrib =
  "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS Community";

function createMarker(house: House, isSelected: boolean): L.Marker {
  const icon = L.divIcon({
    className: "house-marker",
    html: `<div class="house-marker-pin house-marker-${house.category} ${
      house.assistance !== "none" ? "" : ""
    } ${isSelected ? "house-marker-selected" : ""}">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 9.5L12 3l9 6.5"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/>
      </svg>
    </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });

  const marker = L.marker([house.lat, house.lng], { icon });
  const badge =
    house.assistance !== "none"
      ? `<span class="inline-block mt-1 text-[11px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">Bantuan</span>`
      : "";
  const biz =
    house.category === "umkm"
      ? `<span class="inline-block mt-1 text-[11px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">${house.businessName}</span>`
      : "";

  marker.bindPopup(
    `<div style="min-width:180px">
      <div style="font-weight:700;font-size:0.95rem;color:#153214">Rumah ${house.number}</div>
      <div style="color:#475569;margin-top:2px">${house.headOfFamily}</div>
      <div style="color:#64748b;font-size:0.8rem;margin-top:4px">${house.familyMembers} anggota keluarga</div>
      ${biz}
      ${badge}
    </div>`
  );

  return marker;
}

export default function MapView({ houses, selectedId, onSelect, basemap }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const baseLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  // init map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, {
      center: MAP_CENTER,
      zoom: MAP_ZOOM,
      zoomControl: false,
    });
    L.control.zoom({ position: "bottomright" }).addTo(map);
    mapRef.current = map;

    const url = basemap === "satellite" ? satUrl : streetUrl;
    const attrib = basemap === "satellite" ? satAttrib : streetAttrib;
    baseLayerRef.current = L.tileLayer(url, { attribution: attrib, maxZoom: 22 }).addTo(map);

    // Fix tile rendering after layout
    setTimeout(() => map.invalidateSize(), 100);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // swap basemap
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !baseLayerRef.current) return;
    map.removeLayer(baseLayerRef.current);
    const url = basemap === "satellite" ? satUrl : streetUrl;
    const attrib = basemap === "satellite" ? satAttrib : streetAttrib;
    baseLayerRef.current = L.tileLayer(url, { attribution: attrib, maxZoom: 22 }).addTo(map);
    baseLayerRef.current.bringToBack();
  }, [basemap]);

  // manage markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // remove old markers
    Object.values(markersRef.current).forEach((m) => map.removeLayer(m));
    markersRef.current = {};

    houses.forEach((h) => {
      const isSelected = h.id === selectedId;
      const marker = createMarker(h, isSelected);
      marker.on("click", () => onSelect(h.id));
      marker.addTo(map);
      markersRef.current[h.id] = marker;
    });
  }, [houses, selectedId, onSelect]);

  // pan to selected
  useEffect(() => {
    if (!selectedId) return;
    const marker = markersRef.current[selectedId];
    const map = mapRef.current;
    if (!marker || !map) return;
    map.flyTo(marker.getLatLng(), 18, { duration: 0.6 });
    marker.openPopup();
  }, [selectedId]);

  return <div ref={containerRef} className="absolute inset-0 z-0" />;
}
