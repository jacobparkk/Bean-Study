import Link from "next/link";

export interface YelpBusiness {
  id: string;
  name: string;
  image_url: string;
  rating: number;
  review_count: number;
  url: string;
  display_phone?: string;
  location?: {
    display_address: string[];
  };
  hours?: any;
  open_now?: boolean | null;
}

export default function YelpCard({ business }: { business: YelpBusiness }) {
  return (
    <div className="yelp-card">
      <img
        src={business.image_url || "/book-logo.png"}
        alt={business.name}
        className="yelp-card-img"
      />

      <div className="yelp-card-content">
        <h2 className="yelp-card-title">{business.name}</h2>

        <p className="yelp-card-subtext">
          ⭐ {business.rating} ({business.review_count} reviews)
        </p>
      {business.open_now !== null && (
      <p className="yelp-card-subtext">
        {business.open_now ? "🟢 Open Now" : "🔴 Closed"}
      </p>
    )}
        <p className="yelp-card-subtext">
          📍 {business.location?.display_address.join(", ")}
        </p>

        {business.display_phone && (
          <p className="yelp-card-subtext">☎️ {business.display_phone}</p>
        )}

        <Link href={`/locations/${business.id}`} className="yelp-card-button">
          See More About This Location
        </Link>

        <a
          href={business.url}
          target="_blank"
          rel="noopener noreferrer"
          className="yelp-card-button"
          style={{ marginTop: "8px", backgroundColor: "#8b5e3c" }}
        >
          View on Yelp
        </a>
      </div>
    </div>
  );
}
