'use client';
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <div className="splash-container">
        <div className="splash-content">
          <Image
            src="/logo.png"
            alt="BeanStudy Logo"
            width={100}
            height={100}
            className="splash-logo"
          />
          <h1 className="splash-title">BeanStudy</h1>
          <p className="splash-subtitle">Find Your Perfect Study Space</p>
          <Link href="/login" className="splash-button-link">
            <button className="splash-button"> 
              <Image
                src="/logo.png"
                alt="BeanStudy Logo"
                width={24}
                height={24}
                className="splash-button-icon"
              />
              Get Started
            </button>
          </Link>
        </div>
      </div>

      <div className="body-container">
        <div className="about-header">
          <h1>Find Your Perfect Study Space!</h1>
        </div>

        <div className="about-body">
          <Image
            src="/book-logo.png"
            alt="Book Logo"
            width={100}
            height={100}
            className="booklogo-img"
          />
          <p className="about-text">
            Find the best coffeehouses and study spots in Athens. Read reviews, 
            see photos, check peak hours, and discover your next favorite place to 
            focus.
          </p>
          <Image
            src="/book-logo.png"
            alt="Book Logo"
            width={100}
            height={100}
            className="booklogo-img"
          />
        </div>

        <div className="welcome-section">
          <h2>Welcome to BeanStudy</h2>
          <p>
            Whether you're looking for a quiet corner to focus or a lively cafe to study with friends,
            BeanStudy helps you discover the perfect study location in Athens, Georgia.
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <h3>📍 Location Finder</h3>
              <p>Discover study spots near you</p>
            </div>
            <div className="feature-card">
              <h3>🕐 Hours & Info</h3>
              <p>Check operating hours and details</p>
            </div>
            <div className="feature-card">
              <h3>⭐ Reviews & Ratings</h3>
              <p>See what others say about each location</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
