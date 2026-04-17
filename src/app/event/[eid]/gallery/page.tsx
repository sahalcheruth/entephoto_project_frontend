import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { PublicGalleryFolders } from "@/components/feature-specific/gallery/public-gallery-folders";

interface GalleryPageProps {
  params: Promise<{ eid: string }>;
}

export default async function GalleryPage({ params }: GalleryPageProps) {
  const { eid } = await params;

  const API_BASE_URL = "http://127.0.0.1:8000";

  let images: any[] = [];

  try {
    const res = await fetch(`${API_BASE_URL}/api/images/${eid}/`, {
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();

      images = data
        .map((img: any) => {
          let url = img.image;

          if (!url) return null;

          if (!url.startsWith("http")) {
            url = `${API_BASE_URL}${url}`;
          }

          return {
            id: img.id,
            image: url,
          };
        })
        .filter(Boolean);
    }
  } catch (err) {
    console.error("Public gallery error:", err);
  }

  // Create fake folder (All Photos)
  const folders = [
    {
      id: "all",
      title: "All Photos",
      coverImage:
        images.length > 0
          ? images[images.length - 1].image
          : null,
      photoCount: images.length,
    },
  ];

  return (
    <Layout>
      <Navbar />

      <div className="mx-auto max-w-6xl px-6 pt-32 pb-24">
        {/* Header */}
        <div className="mb-16">
          <Badge className="mb-6 border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[10px] tracking-widest text-cyan-400 uppercase">
            Captured Moments
          </Badge>

          <h1 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-4xl font-black text-transparent md:text-6xl tracking-tighter mb-4">
            Memories with you
          </h1>

          <p className="max-w-xl text-lg text-white/50">
            Every smile, every glance, every heartbeat. Framed forever in our digital darkroom.
          </p>
        </div>

        {/* Gallery */}
        <div className="mt-12">
          {images.length > 0 ? (
            /* The wrapper below targets all images inside the component.
               - [&_img]:blur-xl: Applies a heavy, permanent blur.
               - pointer-events-none: Optional - prevents users from right-clicking/dragging.
            */
            <div className="[&_img]:blur-xl [&_img]:select-none overflow-hidden rounded-[40px]">
              <PublicGalleryFolders folders={folders} eventId={eid} />
            </div>
          ) : (
            <div className="py-20 text-center border border-dashed border-white/10 rounded-[40px] bg-white/[0.02]">
              <p className="text-white/40 font-medium">
                No images available for this event yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}