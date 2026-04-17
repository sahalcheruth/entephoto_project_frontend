

const BASE_URL = "http://127.0.0.1:8000/api";

export const uploadImages = async (wedding_id, files) => {
  const formData = new FormData();

  formData.append("wedding_id", wedding_id);

  for (let file of files) {
    formData.append("images", file);
  }

  const res = await fetch(`${BASE_URL}/upload-images/`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("❌ Django Error:", errorText);
    throw new Error("Upload failed");
  }

  return res.json();
};

export const scanFace = async (wedding_id, file) => {
  const formData = new FormData();
  formData.append("wedding_id", wedding_id);
  formData.append("image", file);

  const res = await fetch(`${BASE_URL}/scan-face/`, {
    method: "POST",
    body: formData,
  });

  return res.json();
};
export const getWeddings = async () => {
  const res = await fetch("http://127.0.0.1:8000/api/weddings/");
  const data = await res.json();

  console.log("🔥 RAW API DATA:", data);

  return data.map((item) => ({
    id: String(item.id || item.wedding_id),

    title: item.name || item.title || "Event",

    // DATE
    date:
      item.date ||
      item.event_date ||
      item.created_at ||
      new Date().toISOString(),

    // LOCATION
    location:
      item.location ||
      item.place ||
      item.venue ||
      "No Location",

    // USER
    createdBy: {
      name:
        item.created_by_name ||
        item.createdBy?.name ||
        "Admin",
    },

    // PHOTO COUNT
    photoCount:
      item.photo_count ||
      item.photos_count ||
      0,
  }));
};
// export const getWeddings = async () => {
//   const res = await fetch("http://127.0.0.1:8000/api/weddings/");
//   return res.json();
// };


export const createWedding = async (data) => {
  const res = await fetch("http://127.0.0.1:8000/api/create-wedding/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};




export const deleteWedding = async (id) => {
  const res = await fetch(`http://127.0.0.1:8000/api/delete-wedding/${id}/`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Delete failed");
  }

  return res.json();
};


export const getImagesByEvent = async (eventId) => {
  const res = await fetch(`http://127.0.0.1:8000/api/images/${eventId}/`);
  return res.json();
};