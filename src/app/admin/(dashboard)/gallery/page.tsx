import { GalleryFolders } from "@/components/feature-specific/gallery/gallery-folders";
import { GalleryControls } from "@/components/feature-specific/gallery/gallery-controls";
import { EmptyState } from "@/components/shared/empty-state";
import { requireSession } from "@/lib/services/auth.service";
import { listEvents } from "@/lib/services/event.service";
import { getImagesByEvent } from "@/lib/api";

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ eventId?: string }>;
}) {
  const session = await requireSession();
  const search = await searchParams;

  const API_BASE_URL = "http://127.0.0.1:8000";

  // ✅ FETCH EVENTS
  const events = await listEvents(session.id).catch(() => []);

  const activeEventId = search.eventId || events[0]?.id;

  console.log("🔥 ACTIVE EVENT ID:", activeEventId);
  console.log("🔥 EVENTS LIST:", events);

  // ✅ FETCH IMAGES FROM DJANGO
  let images: any[] = [];

  if (activeEventId) {
    try {
      images = await getImagesByEvent(activeEventId);
    } catch (err) {
      console.error("Image fetch error:", err);
    }
  }

  // ✅ NORMALIZE IMAGE URL (CRITICAL FIX)
  const normalizedImages = images
    .map((img: any) => {
      let url = img?.image;

      // ❌ skip invalid
      if (!url || typeof url !== "string") return null;

      // ✅ ensure full URL
      if (!url.startsWith("http")) {
        url = `${API_BASE_URL}${url}`;
      }

      return {
        id: img.id,
        image: url,
      };
    })
    .filter(Boolean);

  // ✅ SAFE COVER IMAGE (NO EMPTY STRING)
  const coverImage =
    normalizedImages.length > 0 && normalizedImages[0]?.image
      ? normalizedImages[0].image
      : null;

  // ✅ FINAL FOLDER (ONLY ONE - ALL PHOTOS)
  const folders = [
    {
      id: "all",
      title: "All Photos",
      coverImage: coverImage,
      photoCount: normalizedImages.length,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Controls */}
      {events.length > 0 && (
        <GalleryControls
          events={events}
          selectedEventId={activeEventId}
        />
      )}

      {/* Title */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold tracking-tight text-white mb-4">
          Gallery
        </h1>
        <p className="text-slate-500 max-w-xl leading-relaxed text-lg">
          Organize high-resolution captures from the ceremony. Group by timeline for client delivery.
        </p>
      </div>

      {/* Content */}
      {folders[0].photoCount > 0 ? (
        <GalleryFolders folders={folders} eventId={activeEventId} />
      ) : (
        <EmptyState
          title="No images found"
          description="Upload images to see them here."
        />
      )}
    </div>
  );
}