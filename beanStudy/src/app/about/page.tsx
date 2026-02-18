import Image from 'next/image';

export default function AboutPage() {
  return (
    <main>
      
      <div className="about-page-container">
        <div className="about-page-header">
          <Image
            src="/logo.png"
            alt="BeanStudy Logo"
            width={80}
            height={80}
            className="about-page-logo"
          />
          <h1>About BeanStudy</h1>
        </div>

        <div className="about-page-content">
          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              BeanStudy helps students in Athens, Georgia find the perfect study spaces.
              We connect you with coffee shops, libraries, and other locations where you can
              focus, study, and be productive.
            </p>
          </section>

          <section className="about-section">
            <h2>What We Do</h2>
            <p>
              Our platform provides detailed information about study locations including:
            </p>
            <ul className="about-features-list">
              <li>📍 Location addresses and directions</li>
              <li>🕐 Operating hours</li>
              <li>📝 Descriptions and amenities</li>
              <li>⭐ Reviews and ratings</li>
            </ul>
          </section>

          <section className="about-section">
            <h2>Our Team</h2>
            <p>
              BeanStudy is developed by Group Ate for CSCI 4300 - Web Programming at UGA.
            </p>
            <div className="team-info">
              <p><strong>Class Section:</strong> 2:20pm</p>
              <p><strong>Group Name:</strong> Group Ate</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

