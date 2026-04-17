"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Camera, X, ZoomIn, Loader2 } from "lucide-react";
import type { PhotoItem } from "@/lib/services/photo.service";
import { useGlobalUpload } from "@/hooks/use-global-upload";

interface FolderPhotoGridProps {
  photos: PhotoItem[];
  folderId: string;
  eventId: string;
  eventTitle: string;
  userId: string;
}

export function FolderPhotoGrid({
  photos,
  folderId,
  eventId,
  eventTitle,
  userId,
}: FolderPhotoGridProps) {
  const router = useRouter();
  const [lightbox, setLightbox] = useState<PhotoItem | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { items, addFiles, removeFile, completedCount } =
    useGlobalUpload();

  const lastCompletedRef = useRef(0);

  if (completedCount > lastCompletedRef.current) {
    lastCompletedRef.current = completedCount;
    router.refresh();
  }

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files, {
        eventId,
        eventName: eventTitle,
        uploadedBy: userId,
        folderId: folderId === "all" ? undefined : folderId,
      });
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div>
      {/* Upload */}
      {folderId !== "all" && (
        <div className="mb-8 flex items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleUpload}
            id="photo-upload-input"
          />
          <label
            htmlFor="photo-upload-input"
            className="flex cursor-pointer items-center gap-2 rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-bold text-black hover:bg-cyan-300"
          >
            <Camera size={16} />
            ADD TO FOLDER
          </label>
        </div>
      )}

      {/* Empty */}
      {photos.length === 0 && items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-[32px] border border-white/5 bg-white/[0.02] py-24 text-center">
          <Camera size={36} className="text-slate-600" />
          <p className="text-lg font-semibold text-slate-500">
            No photos yet
          </p>
        </div>
      ) : (
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {/* Upload Queue */}
          {items.map((item) => {
            if (item.status === "completed") return null;

            return (
              <div
                key={item.id}
                className="relative mb-4 overflow-hidden rounded-[20px] border border-white/5"
              >
                <img
                  src={item.preview}
                  className="w-full object-cover opacity-60"
                  alt="upload"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  {item.status === "uploading" ? (
                    <Loader2 className="animate-spin text-cyan-400" />
                  ) : (
                    <X className="text-rose-400" />
                  )}
                </div>

                <button
                  onClick={() => removeFile(item.id)}
                  className="absolute top-2 right-2 bg-black/60 p-2 text-white rounded-full"
                >
                  <X size={14} />
                </button>
              </div>
            );
          })}

          {/* Photos */}
          {photos.map((photo) => {
            const safeUrl = photo?.url || "";

            return (
              <div
                key={photo.id}
                className="group relative mb-4 overflow-hidden rounded-[20px] border border-white/5"
              >
                <div className="relative">
                  {safeUrl ? (
                    <img
                      src={safeUrl}
                      alt="Gallery photo"
                      className="w-full object-cover cursor-pointer"
                      onClick={() => setLightbox(photo)}
                    />
                  ) : (
                    <div className="h-[200px] flex items-center justify-center text-slate-500">
                      No Image
                    </div>
                  )}

                  {/* Hover */}
                  {safeUrl && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition">
                      <button
                        onClick={() => setLightbox(photo)}
                        className="bg-white/20 p-3 rounded-full"
                      >
                        <ZoomIn size={20} className="text-white" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lightbox */}
      {lightbox?.url && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white"
            onClick={() => setLightbox(null)}
          >
            <X size={20} />
          </button>

          <div onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.url}
              alt="preview"
              className="max-h-[90vh] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}