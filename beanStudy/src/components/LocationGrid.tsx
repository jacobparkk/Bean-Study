"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Card from "../components/Card";

export default function LocationGrid() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/locations")
      .then((res) => res.json())
      .then((data) => {
        setLocations(data.locations || []);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading…</p>;

  return (
    <div
      className="yelp-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "20px",
        padding: "20px",
      }}
    >
      {locations.map((loc: any) => (
        <Link
          key={loc._id}
          href={`/locations/${loc._id}`}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <Card className="yelp-card">
            {loc.imageUrl && (
              <img
                src={loc.imageUrl}
                alt={loc.name}
                className="yelp-card-img"
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
            )}

            <h3 style={{ marginTop: "12px", marginBottom: "6px" }}>
              {loc.name}
            </h3>


            {loc.location?.displayAddress && (
              <p style={{ margin: 0, color: "#ccc7c7", fontSize: "0.9rem" }}>
                {loc.location.displayAddress.join(", ")}
              </p>
            )}
          </Card>
        </Link>
      ))}
    </div>
  );
}
