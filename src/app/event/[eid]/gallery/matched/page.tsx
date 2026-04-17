import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";

interface PageProps {
  params: Promise<{ eid: string }>;
  searchParams: Promise<{ photos?: string }>;
}

export default async function MatchedGalleryPage({
  params,
  searchParams,
}: PageProps) {
  const { eid } = await params;
  const { photos } = await searchParams;

  const API_BASE_URL = "http://127.0.0.1:8000";

  let matchedPhotos: string[] = [];

  try {
    if (photos) {
      matchedPhotos = JSON.parse(decodeURIComponent(photos));
    }
  } catch (error) {
    console.error("Photo parse error:", error);
  }

  return (
    <Layout>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-3 tracking-tight">
            Your Photos
          </h1>

          <p className="text-white/50 text-lg">
            {matchedPhotos.length} matched memories found
          </p>
        </div>

        {/* Grid */}
        {matchedPhotos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {matchedPhotos.map((img, index) => {
              let url = img;

              if (!url.startsWith("http")) {
                url = `${API_BASE_URL}${url}`;
              }

              return (
                <div
                  key={index}
                  className="group rounded-3xl overflow-hidden bg-white/[0.03] border border-white/10 shadow-xl"
                >
                  {/* Image Click Full Screen */}
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block overflow-hidden"
                  >
                    <img
                      src={url}
                      alt="Matched Photo"
                      className="w-full h-72 object-cover transition duration-500 group-hover:scale-105"
                    />
                  </a>

                  {/* Clean Download Button */}
                  {/* <div className="p-4">
                    <a
                      href={url}
                      download={`photo-${index + 1}.jpg`}
                      className="w-full block text-center rounded-2xl bg-white text-black font-semibold py-3 hover:bg-cyan-400 hover:text-black transition duration-300"
                    >
                      View
                    </a>
                  </div> */}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.02] py-24 text-center">
            <p className="text-white/40 text-lg">
              No matched photos found.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}