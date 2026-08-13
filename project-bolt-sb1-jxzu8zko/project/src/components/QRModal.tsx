import { QRCodeSVG } from "qrcode.react";
import { X, Share2, Download, Smartphone } from "lucide-react";
import { useState } from "react";

interface QRModalProps {
  open: boolean;
  onClose: () => void;
  url: string;
}

export default function QRModal({ open, onClose, url }: QRModalProps) {
  const [copied, setCopied] = useState(false);
  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const handleDownload = () => {
    const svg = document.getElementById("qr-svg");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: "image/svg+xml" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "webgis-sureng-qr.svg";
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-[2000] bg-black/60 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Scan QR Code</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Akses peta WebGIS Sureng I
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="p-4 bg-white rounded-xl border-2 border-slate-100 shadow-sm">
            <QRCodeSVG
              id="qr-svg"
              value={url}
              size={200}
              level="M"
              includeMargin={false}
              bgColor="#ffffff"
              fgColor="#153214"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 text-center bg-primary-50 px-3 py-2 rounded-lg">
            <Smartphone className="w-4 h-4 text-primary-600" />
            <span>Scan dengan kamera HP untuk membuka peta</span>
          </div>

          <div className="w-full bg-slate-50 rounded-lg px-3 py-2 text-xs text-slate-500 font-mono break-all border border-slate-100">
            {url}
          </div>

          <div className="flex gap-2 w-full">
            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              {copied ? "Tersalin!" : "Salin Tautan"}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-slate-100 text-slate-600 text-sm font-medium hover:bg-slate-200 transition-colors"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
