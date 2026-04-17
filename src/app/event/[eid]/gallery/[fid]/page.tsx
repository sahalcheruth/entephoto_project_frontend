import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";
import Link from "next/link";
import { ChevronLeft, Images } from "lucide-react";
import { PublicPhotoGrid } from "@/components/feature-specific/gallery/public-photo-grid";

interface PublicFolderDetailPageProps {
  params: Promise<{ eid: string; fid: string }>;
}

export default async function PublicFolderDetailPage({ params }: PublicFolderDetailPageProps) {
  const { eid, fid } = await params;

  const API_BASE_URL = "http://127.0.0.1:8000";

  let photos: any[] = [];

  try {
    const res = await fetch(`${API_BASE_URL}/api/images/${eid}/`, {
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();

      photos = data
        .map((img: any) => {
          let url = img.image;

          if (!url) return null;

          if (!url.startsWith("http")) {
            url = `${API_BASE_URL}${url}`;
          }

          return {
            id: img.id,
            url,
          };
        })
        .filter(Boolean);
    }
  } catch (err) {
    console.error("Public gallery detail error:", err);
  }

  return (
    <Layout>
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pt-32 pb-24">
        {/* Back */}
        <Link 
          href={`/event/${eid}/gallery`} 
          className="inline-flex items-center gap-2 text-cyan-400 font-bold uppercase text-[10px] mb-6"
        >
          <ChevronLeft size={14} />
          Back to Gallery
        </Link>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
          All Photos
        </h1>

        <div className="flex items-center gap-3 text-white/40 text-sm mb-8">
          <Images size={14} />
          <span>{photos.length} Captures</span>
        </div>

        {/* Grid */}
        <PublicPhotoGrid photos={photos} />
      </div>
    </Layout>
  );
}