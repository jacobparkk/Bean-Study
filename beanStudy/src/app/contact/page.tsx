import Image from 'next/image';

export default function ContactPage() {
  return (
    <main>
      <div className="contact-page-container">
        <div className="contact-page-header">
          <Image
            src="/logo.png"
            alt="BeanStudy Logo"
            width={80}
            height={80}
            className="contact-page-logo"
          />
          <h1>Contact Us</h1>
        </div>

        <div className="contact-page-content">
          <section className="contact-section">
            <h2>Get in Touch</h2>
            <p>
              Have questions, suggestions, or feedback about BeanStudy? We'd love to hear from you!
            </p>
          </section>

          <section className="contact-section">
            <h2>Contact Information</h2>
            <div className="contact-info">
              <p><strong>Email:</strong> contact@beanstudy.com</p>
              <p><strong>University:</strong> University of Georgia</p>
              <p><strong>Course:</strong> CSCI 4300 - Web Programming</p>
              <p><strong>Group:</strong> Group Ate</p>
            </div>
          </section>

          <section className="contact-section">
            <h2>Report an Issue</h2>
            <p>
              If you notice any incorrect information about a study location or experience
              technical issues with the website, please let us know so we can fix it.
            </p>
          </section>

          <section className="contact-section">
            <h2>Suggest a Location</h2>
            <p>
              Know of a great study spot in Athens that we're missing? Contact us with the
              location details and we'll consider adding it to our platform!
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

