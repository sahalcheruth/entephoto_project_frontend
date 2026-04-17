import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Images } from "lucide-react";
import { requireSession } from "@/lib/services/auth.service";
import { getEventById } from "@/lib/services/event.service";
import { FolderPhotoGrid } from "@/components/feature-specific/gallery/folder-photo-grid";

interface FolderPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ eventId?: string }>;
}

export default async function FolderDetailPage({
  params,
  searchParams,
}: FolderPageProps) {
  const session = await requireSession();

  const { slug } = await params;
  const { eventId } = await searchParams;

  const folderId = slug;
  const resolvedEventId = eventId ?? "";

  const API_BASE_URL = "http://127.0.0.1:8000";

  const event =
    resolvedEventId &&
    (await getEventById(resolvedEventId).catch(() => null));

  let photos: any[] = [];

  try {
    if (resolvedEventId) {
      const res = await fetch(
        `${API_BASE_URL}/api/images/${resolvedEventId}/`,
        { cache: "no-store" }
      );

      if (res.ok) {
        const data = await res.json();

        // ✅ FINAL FIX (NO DOUBLE URL)
        photos = data
          .map((img: any) => {
            let url = img.image;

            if (!url) return null;

            // Only add BASE_URL if it's not already full URL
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
    }
  } catch (err) {
    console.error("Image fetch error:", err);
  }

  const meta = {
    name: "All Photos",
    photoCount: photos.length,
    eventId: resolvedEventId,
  };

  if (!meta && folderId !== "all") {
    notFound();
  }

  const folderName = meta.name ?? "All Photos";
  const photoCount = meta.photoCount ?? photos.length;
  const canonicalEventId = meta.eventId ?? resolvedEventId;

  const eventTitle =
    event && typeof event !== "string" && !("error" in event)
      ? event.title
      : "event";

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
        <Link href="/admin/gallery" className="hover:text-slate-300">
          Gallery
        </Link>
        <ChevronRight size={12} className="text-slate-700" />
        <span className="text-cyan-400">{folderName}</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-black text-white mb-2">
          {folderName}
        </h1>

        <div className="flex items-center gap-2 text-slate-500">
          <Images size={14} />
          <span className="text-sm">
            {photoCount.toLocaleString()} Photos
          </span>
        </div>
      </div>

      <div className="mb-8 h-px bg-white/10" />

      <FolderPhotoGrid
        photos={photos}
        folderId={folderId}
        eventId={canonicalEventId}
        eventTitle={eventTitle}
        userId={session.id}
      />
    </div>
  );
}