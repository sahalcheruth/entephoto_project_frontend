"use client";

import { useEffect, useState } from "react";
import { UploadWorkspace } from "@/components/feature-specific/uploads/upload-workspace";
import { getWeddings } from "@/lib/api";

export default function UploadsPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getWeddings();
        setEvents(data);
      } catch (err) {
        console.error("Failed to load events", err);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="space-y-8">
      <UploadWorkspace events={events} userId="admin" />
    </div>
  );
}