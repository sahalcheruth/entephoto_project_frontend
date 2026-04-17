const API_BASE_URL = "http://127.0.0.1:8000";


// ✅ TEMP FIX to stop crashes

export async function createFolder() {
  console.warn("createFolder disabled (Django mode)");
  return null;
}

export async function updateFolder() {
  console.warn("updateFolder disabled (Django mode)");
  return null;
}

export async function deleteFolder() {
  console.warn("deleteFolder disabled (Django mode)");
  return null;
}

export async function listFoldersByEvent(eventId: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/images/${eventId}/`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch folders");
    }

    const images = await res.json();

    console.log("IMAGES:", images);

    return [
      {
        id: "all",
        title: "All Photos",
        photoCount: images.length,

        // 🔥 FIX HERE
        coverUrl: images[0]
          ? `${API_BASE_URL}${images[0].image}`
          : null,
      },
    ];
  } catch (err) {
    console.error("Folder fetch error:", err);
    return [];
  }
}