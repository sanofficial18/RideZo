
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Clock3,
  CarFront,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

function About() {
  return (
    <div className="content-page">
      <header className="navbar">
        <Link to="/" className="brand">
          <img src="/images/ridezo-logo.webp" alt="RideZo Logo" />
        </Link>

        <nav className="nav-links about-nav">
          <Link to="/">Home</Link>
          <Link to="/about" className="active">About Us</Link>
          <Link to="/cars">Our Cars</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/cars" className="nav-book">
            Book Ride <ArrowUpRight size={17} />
          </Link>
        </nav>
      </header>

      <main className="inner-page">
        <section className="about-hero">
          <div>
            <span className="section-label">GET TO KNOW US</span>

            <h1>
              More Than Just a Ride.
              <br />
              It's Your Journey<span>.</span>
            </h1>

            <p>
              Welcome to RideZo, where convenience meets comfort.
              We aim to make car rentals simple, flexible and
              convenient for every journey.
            </p>

            <Link to="/cars" className="primary-btn">
              Explore Our Cars <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>

        <section className="about-intro">
          <span className="section-label">WHO WE ARE</span>
          <h2>Welcome to <span>RideZo.</span></h2>

          <p>
            RideZo is a car rental brand designed to give customers
            flexible travel choices. Whether you need a car for a
            city journey, a family outing or a longer road trip,
            RideZo aims to make finding and booking a vehicle easier.
          </p>

          <p>
            Choose between chauffeur-driven rides and self-drive
            rental options, and find a vehicle that suits your
            travel requirements.
          </p>
        </section>

        <section className="mission-vision">
          <article className="about-info-card">
            <span className="about-card-label">OUR MISSION</span>
            <h2>Making Every Journey Easier.</h2>
            <p>
              To make car rental experiences more accessible and
              convenient by offering flexible travel options and
              a straightforward booking experience.
            </p>
          </article>

          <article className="about-info-card">
            <span className="about-card-label">OUR VISION</span>
            <h2>Moving Towards Better Travel.</h2>
            <p>
              To build a trusted car rental experience where
              customers can explore travel options with confidence,
              convenience and flexibility.
            </p>
          </article>
        </section>

        <section className="why-ridezo">
          <div className="section-heading">
            <span className="section-label">THE RIDEZO EXPERIENCE</span>
            <h2>Why Choose <span>RideZo?</span></h2>
            <p>
              Travel choices designed around your journey.
            </p>
          </div>

          <div className="why-grid">
            <article className="why-card">
              <CarFront />
              <h3>Vehicle Choices</h3>
              <p>
                Explore different vehicle categories to find
                a suitable ride.
              </p>
            </article>

            <article className="why-card">
              <Clock3 />
              <h3>Flexible Options</h3>
              <p>
                Choose chauffeur-driven or self-drive options
                according to your plans.
              </p>
            </article>

            <article className="why-card">
              <ShieldCheck />
              <h3>Simple Booking</h3>
              <p>
                Follow a straightforward process to prepare
                your booking request.
              </p>
            </article>

            <article className="why-card">
              <MapPin />
              <h3>Travel Your Way</h3>
              <p>
                Plan your journeys around your own travel
                requirements.
              </p>
            </article>
          </div>
        </section>

        <section className="about-cta">
          <h2>Ready for Your Next Journey?</h2>
          <p>Find your ride and explore the possibilities with RideZo.</p>

          <Link to="/cars" className="primary-btn">
            Browse Our Cars <ArrowUpRight size={18} />
          </Link>
        </section>
      </main>

      <footer className="footer">
        Created by WebNexa
      </footer>
    </div>
  );
}

export default About;
