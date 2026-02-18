"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface YelpHoursEntry {
  start: string;
  end: string;
  day: number;
}

interface YelpDetailData {
  name: string;
  url: string;
  rating: number;
  review_count: number;
  display_phone?: string;
  location?: {
    display_address: string[];
  };
  hours?: {
    open: YelpHoursEntry[];
    is_open_now?: boolean;
  }[];
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function formatTime(time: string) {
  const hour = parseInt(time.slice(0, 2));
  const minute = parseInt(time.slice(2));
  const date = new Date();
  date.setHours(hour);
  date.setMinutes(minute);

  return date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function YelpDetail({ id }: { id: string }) {
  const [data, setData] = useState<YelpDetailData | null>(null);

  useEffect(() => {
    async function fetchDetails() {
      const res = await fetch(`/api/yelp/details?id=${id}`);
      const json = await res.json();
      setData(json);
    }
    fetchDetails();
  }, [id]);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="yelp-detail-container">
      <Link href="/locations" className="yelp-detail-back">
        ← Back to Locations
      </Link>

      <h1 className="yelp-detail-title">{data.name}</h1>

      <p className="yelp-detail-rating">
        ⭐ {data.rating} ({data.review_count} reviews)
      </p>

      {data.hours?.[0]?.is_open_now !== undefined && (
        <p className="yelp-detail-open">
          {data.hours[0].is_open_now ? "🟢 Open Now" : "🔴 Closed"}
        </p>
      )}

      <div className="yelp-detail-info">
        <p>📍 {data.location?.display_address.join(", ")}</p>
        <p>☎️ {data.display_phone || "No phone listed"}</p>
      </div>

      <h2 className="yelp-detail-subtitle">Weekly Hours</h2>

      <div className="yelp-detail-hours">
        {data.hours?.[0]?.open
          ?.sort((a, b) => a.day - b.day)
          .map((h) => (
            <p key={`${h.day}-${h.start}`} className="yelp-detail-hour-row">
              <strong>{DAYS[h.day]}</strong>: {formatTime(h.start)} –{" "}
              {formatTime(h.end)}
            </p>
          ))}
      </div>

      <a
        href={data.url}
        target="_blank"
        rel="noopener noreferrer"
        className="yelp-detail-yelp-link"
      >
        View on Yelp →
      </a>
    </div>
  );
}
