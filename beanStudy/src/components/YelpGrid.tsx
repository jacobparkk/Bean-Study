"use client";

import { useEffect, useState } from "react";
import YelpCard, { YelpBusiness } from "./YelpCard";

export default function YelpGrid() {
  const [businesses, setBusinesses] = useState<YelpBusiness[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/yelp?location=Athens,GA`)
      .then((res) => res.json())
      .then((data) => {
        setBusinesses(data.businesses || []);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading…</p>;

  return (
    <div className="yelp-grid">
      {businesses.map((b) => (
        <YelpCard key={b.id} business={b} />
      ))}
    </div>
  );
}
