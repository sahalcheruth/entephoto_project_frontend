import Image from "next/image";
import Link from "next/link";
import { Images } from "lucide-react";

interface Folder {
  id: string;
  title: string;
  coverImage: string | null;
  photoCount: number;
}

export function PublicGalleryFolders({
  folders,
  eventId,
}: {
  folders: Folder[];
  eventId: string;
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {folders.map((folder) => {
        const href = `/event/${eventId}/scan`;

        return (
          <Link key={folder.id} href={href}>
            <div className="group flex flex-col bg-[#141416]/50 border border-white/5 rounded-[40px] p-2 hover:bg-[#141416] transition-all hover:scale-[1.02]">

              {/* IMAGE */}
              <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden bg-white/5 mb-4">
                {folder.coverImage ? (
                  <img
                    src={folder.coverImage}
                    alt={folder.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-slate-600">
                    <Images size={48} className="opacity-20" />
                  </div>
                )}
              </div>

              {/* INFO */}
              <div className="px-4 pb-4">
                <h3 className="text-xl font-bold text-white mb-1">
                  {folder.title}
                </h3>

                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Images size={12} />
                  <span>{folder.photoCount} Photos</span>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}