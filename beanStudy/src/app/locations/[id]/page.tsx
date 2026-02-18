import LocationActions from "@/components/LocationActions";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function formatTime(time: string) {
  if (!time || time.length < 4) return time;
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

export default async function LocationDetailPage(props: any) {
  const { id } = await props.params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/locations/${id}`,
    { cache: "no-store" }
  );

  const data = await res.json();

  if (!data.success) {
    return (
      <main style={{ padding: "2rem" }}>
        <div className="yelp-detail-container">
          <h2 className="yelp-detail-title">Location not found</h2>
        </div>
      </main>
    );
  }

  const location = data.location;

  return (
    <main style={{ padding: "2rem" }}>
      <div className="yelp-detail-container">
      
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '1.5rem' 
        }}>
          <a href="/locations" className="yelp-detail-back" style={{ marginBottom: 0 }}>
            ← Back to Locations
          </a>
          
          <LocationActions id={id} />
        </div>

        <h1 className="yelp-detail-title">{location.name}</h1>

        {location.rating && (
          <p className="yelp-detail-rating">{location.rating} ⭐</p>
        )}

        <img
          src={location.imageUrl || "/placeholder.png"}
          alt={location.name}
          className="yelp-card-img"
          style={{ borderRadius: "12px" }}
        />

        <div className="yelp-detail-info">
          {location.displayPhone && (
            <p><strong>Phone:</strong> {location.displayPhone}</p>
          )}

          {location.location?.displayAddress?.length > 0 && (
            <p>
              <strong>Address:</strong>{" "}
              {location.location.displayAddress.join(", ")}
            </p>
          )}
        </div>

        {location.description && (
          <p className="yelp-detail-rating">
            <strong>Description:</strong> {location.description}
          </p>
        )}

        {location.openNow !== undefined && (
          <p className="yelp-detail-open">
            <strong>Status:</strong>{" "}
            <span style={{ color: location.openNow ? "green" : "red" }}>
              {location.openNow ? "Open Now" : "Closed"}
            </span>
          </p>
        )}

        {location.hours && (
          <>
            <h3 className="yelp-detail-subtitle">Hours</h3>
            <div className="yelp-detail-hours">
              {Array.isArray(location.hours) && location.hours[0]?.open ? (
                // Case 1: Yelp Structured Data
                location.hours[0].open
                  .sort((a: any, b: any) => a.day - b.day)
                  .map((h: any, i: number) => (
                    <div className="yelp-detail-hour-row" key={i}>
                      <strong>{DAYS[h.day]}</strong>: {formatTime(h.start)} – {formatTime(h.end)}
                    </div>
                  ))
              ) : (
                <div className="yelp-detail-hour-row">
                  {typeof location.hours === 'string' 
                    ? location.hours 
                    : JSON.stringify(location.hours).replace(/["{}]/g, '')}
                </div>
              )}
            </div>
          </>
        )}

        {location.url && (
          <a href={location.url} target="_blank" className="yelp-detail-yelp-link">
            View on Yelp
          </a>
        )}
      </div>
    </main>
  );
}