
import { useState, useEffect, useRef } from "react";
import {
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  Menu,
  X,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  Clock3,
  Users,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import { cars } from "./data/cars";

import CarDetails from "./pages/CarDetails";
import Booking from "./pages/Booking";
import TripTracking from "./pages/TripTracking";
import FinalPayment from "./pages/FinalPayment";
import About from "./pages/About";
import Contact from "./pages/Contact";

import "./App.css";
import "./Cars.css";
import "./Pages.css";


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={closeMenu}>
        <img src="/images/ridezo-logo.webp" alt="RideZo Logo" />
      </Link>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <NavLink to="/" end onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/about" onClick={closeMenu}>
          About Us
        </NavLink>

        <NavLink to="/cars" onClick={closeMenu}>
          Our Cars
        </NavLink>

        <NavLink to="/contact" onClick={closeMenu}>
          Contact Us
        </NavLink>

        <Link
          to="/cars"
          className="nav-book"
          onClick={closeMenu}
        >
          Book Ride <ArrowUpRight size={17} />
        </Link>
      </nav>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}


function Footer() {
  return (
    <footer className="footer">
      Created by WebNexa
    </footer>
  );
}

function Hero() {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        scale: 1.12,
        x: 25,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(contentRef.current, {
        y: -60,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "70% top",
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main id="home">
      <section className="hero" ref={heroRef}>
        <div className="hero-content" ref={contentRef}>
          <span className="eyebrow">
            <span className="orange-dot"></span>
            YOUR JOURNEY STARTS HERE
          </span>

          <h1>
            Drive Your
            <br />
            Dreams <span>Further.</span>
          </h1>

          <p className="hero-description">
            From everyday city rides to unforgettable road trips.
            Find your perfect ride with RideZo.
          </p>

          <div className="hero-actions">
            <Link to="/cars" className="primary-btn">
              Book Your First Car
              <ArrowUpRight size={19} />
            </Link>

            <Link to="/about" className="secondary-btn">
              Discover RideZo
            </Link>
          </div>

          <div className="hero-features">
            <div><ShieldCheck /><span>Easy Booking</span></div>
            <div><Clock3 /><span>Flexible Rentals</span></div>
            <div><MapPin /><span>Travel Your Way</span></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image" ref={imageRef}></div>

          <div className="image-caption">
            <span>YOUR NEXT JOURNEY</span>
            <strong>Starts with RideZo.</strong>
          </div>
        </div>
      </section>
    </main>
  );
}

function CarCard({ car }) {
  return (
    <article className="car-card">
      <div className="car-image-wrapper">
        <img
          src={car.image}
          alt={car.name}
          className="car-image"
          loading="lazy"
        />

        <span className="car-category">
          {car.category}
        </span>
      </div>

      <div className="car-info">
        <h3>{car.name}</h3>

        <div className="car-seats">
          <Users size={16} />
          <span>{car.seats} seats (including driver)</span>
        </div>

        <div className="car-pricing">
          <div>
            <span>With Driver</span>
            <strong>
              ₹{car.driverPrice}<small>/km</small>
            </strong>
          </div>

          <div>
            <span>Self Drive</span>
            <strong>
              ₹{car.selfDrivePrice.toLocaleString("en-IN")}
              <small>/day</small>
            </strong>
          </div>
        </div>

        <Link
          to={`/car/${car.id}`}
          className="car-book-btn"
        >
          View Details <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}



function JourneySection() {
  const sectionRef = useRef(null);
  const backgroundRef = useRef(null);
  const roadRef = useRef(null);
  const carRef = useRef(null);
  const headingRef = useRef(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=1800",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      timeline
        .fromTo(
          headingRef.current,
          { opacity: 0, y: 80 },
          { opacity: 1, y: 0, duration: 1 }
        )
      .to(
        backgroundRef.current,
        {
          x: -220,
          scale: 1.2,
          ease: "none",
          duration: 3,
        },
        "<"
      )
        .to(
          roadRef.current,
          { x: -180, duration: 2 },
          "<"
        )
        .fromTo(
          carRef.current,
          { x: "-35vw" },
          { x: "65vw", duration: 3 },
          "<"
        )
        .to(
          headingRef.current,
          { opacity: 0, y: -60, duration: 1 }
        )
        .fromTo(
          detailsRef.current,
          {
            autoAlpha: 0,
            y: 100,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
          }
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="journey-section" ref={sectionRef}>
      <div
        className="journey-background"
        ref={backgroundRef}
      />

      <div className="journey-overlay" />

      <div className="journey-road-layer" ref={roadRef}>
        <div className="journey-road-line" />
      </div>

    

      <div className="journey-content">
        <div ref={headingRef}>
          <span>MORE THAN JUST A DRIVE</span>
          <h2>
            Every Road Has
            <br />
            A <span>Story.</span>
          </h2>
          <p>
            Discover the freedom of choosing your own journey.
          </p>
        </div>

        <div className="journey-details" ref={detailsRef}>
          <span>YOUR JOURNEY, YOUR WAY</span>
          <h2>Make Every Mile Count.</h2>
          <p>
            From city streets to open highways, RideZo
            helps you explore travel possibilities.
          </p>
        </div>
      </div>

      <div className="journey-scroll-indicator">
        SCROLL TO EXPLORE
      </div>
    </section>
  );
}


function FeaturedCars() {
  const featuredCars = cars.filter((car) => car.featured);

  return (
    <section className="cars-section" id="cars">
      <div className="section-heading">
        <span className="section-label">
          EXPLORE OUR FLEET
        </span>

        <h2>
          Find Your <span>Perfect Ride</span>
        </h2>

        <p>
          From comfortable city drives to premium family journeys,
          discover a car that matches your travel plans.
        </p>
      </div>

      <div className="cars-grid">
        {featuredCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>

      <div className="show-all-wrapper">
        <Link to="/cars" className="show-all-btn">
          Explore All 15 Cars <ArrowUpRight size={18} />
        </Link>

        <p>Explore our complete collection of 15 vehicles.</p>
      </div>
    </section>
  );
}


function DrivingAnimation() {
  return (
    <section className="driving-animation">
      <div className="road-label">
        <span>YOUR JOURNEY</span>
        <strong>Starts with RideZo.</strong>
      </div>

      <div className="animated-road">
        <div className="road-line"></div>

        <div className="moving-car">
          <svg
            viewBox="0 0 150 75"
            width="150"
            height="75"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 48 L28 29 Q32 23 43 22 L91 22 Q101 23 109 34 L125 40 L134 48 L134 59 L14 59 L14 51 Q14 48 18 48Z"
              fill="#FF6B00"
            />
            <path
              d="M39 28 L88 28 Q96 29 103 41 L30 41Z"
              fill="#132B49"
            />
            <path
              d="M68 28 L68 41"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d="M15 48 L135 48"
              stroke="#E85F00"
              strokeWidth="2"
            />
            <rect x="12" y="47" width="8" height="5" rx="2" fill="#FFF0DF"/>
            <rect x="128" y="47" width="9" height="5" rx="2" fill="#FFF0DF"/>
            <circle cx="40" cy="59" r="11" fill="#1A1A1A"/>
            <circle cx="40" cy="59" r="5" fill="#C8CDD3"/>
            <circle cx="108" cy="59" r="11" fill="#1A1A1A"/>
            <circle cx="108" cy="59" r="5" fill="#C8CDD3"/>
          </svg>
        </div>
      </div>
    </section>
  );
}


function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedCars />
      <Footer />
    </>
  );
}


function CarsPage() {
  return (
    <>
      <Navbar />

      <main className="inner-page">
        <section className="page-hero">
          <span className="section-label">EXPLORE OUR FLEET</span>

          <h1>
            Our <span>Cars.</span>
          </h1>

          <p>
            Explore our collection of vehicles and choose the
            right ride for your journey.
          </p>
        </section>

        <section className="cars-section catalogue-section">
          <div className="cars-grid">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Remove old GSAP scroll triggers and pinned sections
    ScrollTrigger.getAll().forEach((trigger) => {
      trigger.kill(true);
    });

    // Reset scroll position after navigation
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}


function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cars" element={<CarsPage />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/car/:id" element={<CarDetails />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/tracking" element={<TripTracking />} />
        <Route path="/final-payment" element={<FinalPayment />} />
      </Routes>
    </>
  );
}

export default App;
