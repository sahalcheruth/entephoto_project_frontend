"use client";

import { useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Camera, Upload, Loader2, X } from "lucide-react"; // Optional icons

export default function FaceScanPage() {
  const params = useParams();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const eid = params.eid as string;

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);

    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  const scanFace = async () => {
    if (!file) return;

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("wedding_id", eid);
      formData.append("image", file);

      const res = await fetch("http://127.0.0.1:8000/api/scan-face/", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.matched_images && data.matched_images.length > 0) {
        const encoded = encodeURIComponent(JSON.stringify(data.matched_images));
        router.push(`/event/${eid}/gallery/matched?photos=${encoded}`);
      } else {
        alert("No matches found. Try a clearer photo!");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Find Your Photos
          </h1>
          <p className="mt-2 text-slate-400">
            Upload a selfie and we'll find every photo you're in.
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
          {!preview ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="group cursor-pointer border-2 border-dashed border-slate-700 hover:border-cyan-500/50 transition-all rounded-2xl p-10 flex flex-col items-center justify-center bg-slate-800/50"
            >
              <div className="bg-cyan-500/10 p-4 rounded-full group-hover:scale-110 transition-transform">
                <Camera className="w-8 h-8 text-cyan-400" />
              </div>
              <p className="mt-4 font-medium text-slate-200">Tap to upload or take a photo</p>
              <p className="text-sm text-slate-500">JPG, PNG (Max 5MB)</p>
            </div>
          ) : (
            <div className="relative group">
              <img 
                src={preview} 
                alt="Preview" 
                className="w-full h-64 object-cover rounded-2xl border border-slate-700"
              />
              <button 
                onClick={() => { setFile(null); setPreview(null); }}
                className="absolute -top-2 -right-2 bg-red-500 p-1.5 rounded-full shadow-lg hover:bg-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*"
          />

          <button
            onClick={scanFace}
            disabled={!file || loading}
            className={`w-full mt-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2
              ${!file || loading 
                ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
                : "bg-cyan-500 hover:bg-cyan-400 text-white shadow-lg shadow-cyan-500/20 active:scale-[0.98]"}`}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Scanning Gallery...
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                Find My Photos
              </>
            )}
          </button>
        </div>

        {/* Footer Info */}
        <p className="text-center text-xs text-slate-600 uppercase tracking-widest">
          Powered by yecx Face Recognition
        </p>
      </div>
    </div>
  );
}