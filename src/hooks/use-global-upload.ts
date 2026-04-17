"use client";

import { useUploadStore } from "@/store/upload-store";
import { uploadImages } from "@/lib/api";

export function useGlobalUpload() {
  const store = useUploadStore();

  const startUpload = async () => {
    console.log("🚀 startUpload triggered");

    if (!store.uploadContext) {
      alert("No upload context");
      return;
    }

    const eventId = store.uploadContext.eventId;

    if (!eventId) {
      alert("Event ID missing");
      return;
    }

    const files = store.items.map((item: any) => item.file);

    if (!files.length) {
      alert("No files selected");
      return;
    }

    try {
      // 🔥 SET ALL ITEMS TO UPLOADING
      store.items.forEach((item: any) => {
        store._updateItem(item.id, {
          ...item,
          status: "uploading",
        });
      });

      const res = await uploadImages(eventId, files);

      console.log("✅ Upload response:", res);

      // 🔥 MARK ALL AS COMPLETED
      store.items.forEach((item: any) => {
        store._updateItem(item.id, {
          ...item,
          status: "completed",
          progress: 100,
        });
      });

      // 🔥 CLEAR AFTER SUCCESS
      // setTimeout(() => {
      //   store.clearAll();
      // }, 1500);

    } catch (err) {
      console.error("❌ Upload error:", err);

      // 🔥 MARK FAILED
      store.items.forEach((item: any) => {
        store._updateItem(item.id, {
          ...item,
          status: "failed",
          error: "Upload failed",
        });
      });
    }
  };

  return {
    ...store,
    startUpload,
  };
}