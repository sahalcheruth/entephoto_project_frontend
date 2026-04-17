// src/lib/services/event.service.ts

export async function listEvents(userId: string) {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/weddings/", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch events");
    }

    const data = await res.json();

    return data.map((item: any) => ({
      id: String(item.id),           // ✅ Django ID
      title: item.name || item.title,
      date: item.date,
      location: item.location || "",
      createdBy: {
        id: userId,
        name: "Admin",
      },
    }));
  } catch (err) {
    console.error("Event fetch error:", err);
    return [];
  }
}

export async function createEvent(data: any) {
  const res = await fetch("http://127.0.0.1:8000/api/create-wedding/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function getEventById(eventId: string) {
  const res = await fetch(`http://127.0.0.1:8000/api/weddings/${eventId}/`);
  return res.json();
}

export async function updateEvent(eventId: string, data: any) {
  const res = await fetch(`http://127.0.0.1:8000/api/weddings/${eventId}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function deleteEvent(eventId: string) {
  const res = await fetch(`http://127.0.0.1:8000/api/delete-wedding/${eventId}/`, {
    method: "DELETE",
  });

  return res.json();
}