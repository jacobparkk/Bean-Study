"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import YelpCard, { YelpBusiness } from "../../components/YelpCard";

type DbLocation = {
  _id: string;
  yelpId?: string;
  name: string;
  imageUrl?: string;
  description: string;
  url?: string;
  rating?: number;
  reviewCount?: number;
  displayPhone?: string;
  location?: { displayAddress?: string[] };
  hours?: unknown;
  openNow?: boolean;
};

type DbFavorite = {
  _id: string;
  userId: string;
  name: string;
  location?: string;
  notes?: string;
  yelpId?: string;
  rating?: number;
  reviewCount?: number;
  url?: string;
};

export default function StudyHubPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [yelpBusinesses, setYelpBusinesses] = useState<YelpBusiness[]>([]);
  const [yelpLoading, setYelpLoading] = useState(true);
  const [yelpError, setYelpError] = useState<string | null>(null);

  const [dbLocations, setDbLocations] = useState<DbLocation[]>([]);
  const [dbLoading, setDbLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  const [favorites, setFavorites] = useState<DbFavorite[]>([]);
  const [favLoading, setFavLoading] = useState(true);
  const [favError, setFavError] = useState<string | null>(null);

  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [surpriseSpot, setSurpriseSpot] = useState<YelpBusiness | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const userId = session?.user?.email || session?.user?.name || "guest";

  useEffect(() => {
    async function fetchYelp() {
      try {
        setYelpLoading(true);
        setYelpError(null);

        const res = await fetch("/api/yelp?location=Athens,GA");
        if (!res.ok) throw new Error(`Yelp API error: ${res.status}`);

        const data = await res.json();
        setYelpBusinesses(data.businesses || []);
      } catch (err: any) {
        console.error("Error fetching Yelp data:", err);
        setYelpError(err.message || "Failed to load coffee shops.");
      } finally {
        setYelpLoading(false);
      }
    }
    fetchYelp();
  }, []);

  useEffect(() => {
    async function fetchLocations() {
      try {
        setDbLoading(true);
        setDbError(null);

        const res = await fetch("/api/locations");
        if (!res.ok) throw new Error(`Locations API error: ${res.status}`);

        const data = await res.json();
        setDbLocations(data.locations || []);
      } catch (err: any) {
        console.error("Error fetching DB locations:", err);
        setDbError(err.message || "Failed to load BeanStudy locations.");
      } finally {
        setDbLoading(false);
      }
    }
    fetchLocations();
  }, []);

  useEffect(() => {
    if (!userId) return;

    async function fetchFavorites() {
      try {
        setFavLoading(true);
        setFavError(null);

        const res = await fetch("/api/favorites");
        if (!res.ok) throw new Error(`Favorites API error: ${res.status}`);

        const data = await res.json();
        const favs: DbFavorite[] = data.favorites || [];

        const userFavs = favs.filter((f) => f.userId === userId);
        setFavorites(userFavs);

        const drafts: Record<string, string> = {};
        userFavs.forEach((f) => {
          if (f.notes) drafts[f._id] = f.notes;
        });
        setNoteDrafts(drafts);
      } catch (err: any) {
        console.error("Error fetching favorites:", err);
        setFavError(err.message || "Failed to load favorites.");
      } finally {
        setFavLoading(false);
      }
    }

    fetchFavorites();
  }, [userId]);

  const handleFavoriteFromYelp = async (b: YelpBusiness) => {
    if (favorites.some((f) => f.yelpId === b.id)) return;

    try {
      const res = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          name: b.name,
          location: b.location?.display_address.join(", "),
          yelpId: b.id,
          rating: b.rating,
          reviewCount: b.review_count,
          url: b.url,
          notes: "",
        }),
      });

      const data = await res.json();
      const newFav: DbFavorite = data.favorite;

      setFavorites((prev) => [...prev, newFav]);
      setNoteDrafts((prev) => ({ ...prev, [newFav._id]: "" }));
    } catch (err) {
      console.error("Error adding favorite from Yelp:", err);
    }
  };

  const handleFavoriteFromLocation = async (loc: DbLocation) => {
    const locAddress = loc.location?.displayAddress?.join(", ") || "";

    if (favorites.some((f) => f.name === loc.name && f.location === locAddress))
      return;

    try {
      const res = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          name: loc.name,
          location: locAddress,
          yelpId: loc.yelpId,
          rating: loc.rating,
          reviewCount: loc.reviewCount,
          url: loc.url,
          notes: "",
        }),
      });

      const data = await res.json();
      const newFav: DbFavorite = data.favorite;

      setFavorites((prev) => [...prev, newFav]);
      setNoteDrafts((prev) => ({ ...prev, [newFav._id]: "" }));
    } catch (err) {
      console.error("Error adding favorite from BeanStudy location:", err);
    }
  };

  const handleSaveNotes = async (id: string) => {
    const notes = noteDrafts[id] ?? "";
    try {
      const res = await fetch(`/api/favorites/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });

      const data = await res.json();
      const updated: DbFavorite = data.favorite;

      setFavorites((prev) =>
        prev.map((f) => (f._id === id ? updated : f))
      );
    } catch (err) {
      console.error("Error saving notes:", err);
    }
  };

  const handleDeleteFavorite = async (id: string) => {
    try {
      await fetch(`/api/favorites/${id}`, { method: "DELETE" });

      setFavorites((prev) => prev.filter((f) => f._id !== id));
      setNoteDrafts((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    } catch (err) {
      console.error("Error deleting favorite:", err);
    }
  };

  const handleClearNote = async (id: string) => {
    try {
      const res = await fetch(`/api/favorites/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: "" }),
      });

      const data = await res.json();
      const updated: DbFavorite = data.favorite;

      setFavorites((prev) =>
        prev.map((f) => (f._id === id ? updated : f))
      );

      setNoteDrafts((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    } catch (err) {
      console.error("Error clearing note:", err);
    }
  };

  const handleSurpriseMe = () => {
  if (!dbLocations || dbLocations.length === 0) {
    alert("No BeanStudy locations available!");
    return;
  }

  const random = Math.floor(Math.random() * dbLocations.length);
  const spot = dbLocations[random];

  setSurpriseSpot({
    id: spot._id,
    name: spot.name,
    image_url: spot.imageUrl || "/default-coffee.jpg", 
    rating: spot.rating ?? 0,
    review_count: spot.reviewCount ?? 0,
    url: spot.url ?? "",
    location: {
      display_address: spot.location?.displayAddress || ["Address unavailable"],
    },
  });
};


  const filteredYelp = yelpBusinesses.filter((b) => {
    if (!searchTerm.trim()) return true;

    const q = searchTerm.toLowerCase();
    const name = b.name.toLowerCase();
    const address =
      b.location?.display_address?.join(", ")?.toLowerCase() ?? "";

    return name.includes(q) || address.includes(q);
  });

  if (status === "loading") return null;
  if (!session) return null;

  return (
    <main className="studyhub-page">
      <section className="studyhub-hero">
        <div className="studyhub-hero-image">
          <Image
            src="/splash.png"
            alt="Student studying"
            fill
            priority
            className="studyhub-hero-img"
          />
          <div className="studyhub-hero-overlay" />

          <div className="studyhub-hero-text">
            <h1>Your Study Hub!</h1>
            <p>Save your favorite study spots around Athens!</p>

            <div className="studyhub-hero-buttons">
              <button
                onClick={() =>
                  document
                    .getElementById("favorites-section")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                View Favorites ☕
              </button>

              <button
                onClick={() =>
                  document
                    .getElementById("browse-yelp-section")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Browse Coffee Shops 🔍
              </button>

              <button
                onClick={() =>
                  
                  document
                    .getElementById("surprise-section")
                    ?.scrollIntoView({ behavior: "smooth" })
                    
                }
              >
                Surprise Me ✨
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="studyhub-main">
        <div
          className="studyhub-surprise-banner"
          onClick={() => {

            
            document
              .getElementById("surprise-section")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="surprise-text">Can’t think of a study spot?</span>
          <button className="surprise-link-button">Let us surprise you!</button>
        </div>

        <div id="favorites-section" className="studyhub-favorites-header">
          <div className="favorites-icon">★</div>
          <h2>Favorites</h2>
        </div>

        <div className="studyhub-spots-list">
          {favLoading ? (
            <p>Loading favorites…</p>
          ) : favError ? (
            <p style={{ color: "darkred" }}>{favError}</p>
          ) : favorites.length === 0 ? (
            <p className="studyhub-empty">
              You don’t have any favorites yet. Browse spots below!
            </p>
          ) : (
            favorites.map((fav) => (
              <div key={fav._id} className="studyhub-spot-card">
                <div className="spot-card-header">
                  <span className="spot-pin">📍</span>
                  <h3>{fav.name}</h3>
                </div>

                {fav.location && (
                  <p className="spot-location">{fav.location}</p>
                )}

                {(fav.rating || fav.url) && (
                  <div
                    style={{
                      marginLeft: "1.6rem",
                      marginBottom: "0.5rem",
                      fontSize: "0.9rem",
                    }}
                  >
                    {fav.rating && (
                      <p style={{ margin: 0 }}>
                        ⭐ {fav.rating}{" "}
                        {fav.reviewCount && `(${fav.reviewCount} reviews)`}
                      </p>
                    )}
                    {fav.url && (
                      <a
                        href={fav.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          textDecoration: "underline",
                          color: "#a75a2a",
                        }}
                      >
                        View on Yelp →
                      </a>
                    )}
                  </div>
                )}

                <div className="spot-notes">
                  <h4>What I like about this spot 🤎</h4>

                  {fav.notes && (
                    <div className="spot-notes-saved">
                      <span>{fav.notes}</span>
                      <button
                        className="spot-notes-clear-btn"
                        onClick={() => handleClearNote(fav._id)}
                      >
                        Clear Note
                      </button>
                    </div>
                  )}

                  <textarea
                    className="spot-notes-textarea"
                    value={noteDrafts[fav._id] ?? ""}
                    onChange={(e) =>
                      setNoteDrafts((prev) => ({
                        ...prev,
                        [fav._id]: e.target.value,
                      }))
                    }
                    placeholder="Good WiFi, comfy seats, quiet…"
                    rows={3}
                  />

                  <button
                    className="spot-notes-add-btn"
                    onClick={() => handleSaveNotes(fav._id)}
                  >
                    Save Note
                  </button>
                </div>

                <button
                  className="delete-spot-btn"
                  onClick={() => handleDeleteFavorite(fav._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        <div className="studyhub-yelp-section" style={{ marginTop: "2.5rem" }}>
          <h2>BeanStudy Locations</h2>

          {dbLoading && <p>Loading…</p>}
          {dbError && <p style={{ color: "darkred" }}>{dbError}</p>}

          <div className="yelp-grid">
            {dbLocations.map((loc) => (
              <div key={loc._id} className="studyhub-yelp-card-wrapper">
                <div className="yelp-card">
                  {loc.imageUrl && (
                    <img
                      src={loc.imageUrl}
                      alt={loc.name}
                      className="yelp-card-img"
                    />
                  )}

                  <div className="yelp-card-content">
                    <h3 className="yelp-card-title">{loc.name}</h3>

                    {loc.location?.displayAddress?.length ? (
                      <p className="yelp-card-subtext">
                        {loc.location.displayAddress.join(", ")}
                      </p>
                    ) : null}

                    {loc.rating && (
                      <p className="yelp-card-subtext">
                        ⭐ {loc.rating} ({loc.reviewCount ?? 0} reviews)
                      </p>
                    )}
                  </div>
                </div>

                <button
                  className="add-spot-btn"
                  onClick={() => handleFavoriteFromLocation(loc)}
                >
                  Add to Favorites 🤎
                </button>
              </div>
            ))}
          </div>
        </div>

        <div
          id="browse-yelp-section"
          className="studyhub-yelp-section"
          style={{ marginTop: "2.5rem" }}
        >
          <h2>Browse Coffee Shops in Athens</h2>

          <div style={{ marginBottom: "1.5rem", maxWidth: "320px" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.95rem",
                fontWeight: 600,
                marginBottom: "0.25rem",
              }}
            >
              Search coffee shops
            </label>

            <input
              type="text"
              placeholder="e.g. Jittery Joe's"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "0.55rem 0.7rem",
                borderRadius: "8px",
                border: "1px solid #d1c3b6",
              }}
            />
          </div>

          {yelpLoading && <p>Loading coffee shops…</p>}
          {yelpError && <p style={{ color: "darkred" }}>{yelpError}</p>}

          <div className="yelp-grid">
            {filteredYelp.map((b) => (
              <div key={b.id} className="studyhub-yelp-card-wrapper">
                <YelpCard business={b} />
                <button
                  className="add-spot-btn"
                  onClick={() => handleFavoriteFromYelp(b)}
                >
                  Add to Favorites 🤎
                </button>
              </div>
            ))}
          </div>
        </div>

        <div
          id="surprise-section"
          className="studyhub-surprise-section"
          style={{ marginTop: "2.5rem" }}
        >
          <h2>Surprise Me ✨</h2>
          <p>You can't decide? We'll pick a random Athens café.</p>

          <button
          className="surprise-me-btn"
          onClick={handleSurpriseMe}
          disabled={!dbLocations.length}
        >
          Surprise Me!
        </button>

          {surpriseSpot && (
            <div className="studyhub-spot-card" style={{ marginTop: "1rem" }}>
              <div className="spot-card-header">
                <span className="spot-pin">✨</span>
                <h3>{surpriseSpot.name}</h3>
              </div>

              <p className="spot-location">
                {surpriseSpot.location?.display_address.join(", ")}
              </p>

              <p style={{ marginLeft: "1.6rem", fontSize: "0.9rem" }}>
                ⭐ {surpriseSpot.rating} ({surpriseSpot.review_count} reviews)
              </p>

              <button
                className="add-spot-btn"
                onClick={() => handleFavoriteFromYelp(surpriseSpot)}
              >
                Add to Favorites 🤎
              </button>

              <div className="studyhub-scrolltop-wrapper">
                <button
                  className="studyhub-scrolltop-btn"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  ↑ Back to Top
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
