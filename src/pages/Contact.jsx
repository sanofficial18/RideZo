
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
} from "lucide-react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to submit enquiry.");
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Contact form error:", err);
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to the RideZo server. Please try again."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="content-page">
      <header className="navbar">
        <Link to="/" className="brand">
          <img src="/images/ridezo-logo.webp" alt="RideZo Logo" />
        </Link>

        <nav className="nav-links about-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/cars">Our Cars</Link>
          <Link to="/contact" className="active">Contact Us</Link>
          <Link to="/cars" className="nav-book">
            Book Ride <ArrowUpRight size={17} />
          </Link>
        </nav>
      </header>

      <main className="inner-page">
        <section className="page-hero">
          <span className="section-label">GET IN TOUCH</span>

          <h1>
            Let's Talk About <span>Your Journey.</span>
          </h1>

          <p>
            Have a question or need help choosing a ride?
            Get in touch with the RideZo team.
          </p>
        </section>

        <section className="contact-layout">
          <div className="contact-information">
            <span className="section-label">CONTACT INFORMATION</span>

            <h2>We're Here to Help.</h2>

            <p>
              Reach out to us for car rental enquiries,
              booking assistance or general information.
            </p>

            <a href="tel:7718063031" className="contact-detail">
              <span><Phone /></span>
              <div>
                <small>Call Us</small>
                <strong>7718063031</strong>
              </div>
            </a>

            <a href="mailto:ridezo@gmail.com" className="contact-detail">
              <span><Mail /></span>
              <div>
                <small>Email Us</small>
                <strong>ridezo@gmail.com</strong>
              </div>
            </a>

            <div className="contact-detail">
              <span><MapPin /></span>
              <div>
                <small>Location</small>
                <strong>Contact us for service availability</strong>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success">
                <div className="success-icon">✓</div>

                <h2>Thank You!</h2>

                <p>
                  Your enquiry has been successfully saved.
                  The RideZo team can review it in the database.
                </p>

                <button
                  className="contact-submit"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: "",
                    });
                  }}
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <>
                <span className="section-label">SEND AN ENQUIRY</span>
                <h2>Write to Us.</h2>

                <form onSubmit={handleSubmit}>
                  <label>
                    Full Name
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </label>

                  <label>
                    Email Address
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </label>

                  <label>
                    Mobile Number
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your mobile number"
                      pattern="[6-9][0-9]{9}"
                      title="Enter a valid 10-digit Indian mobile number"
                      required
                    />
                  </label>

                  <label>
                    Subject
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        Select enquiry type
                      </option>
                      <option value="car-rental">Car Rental Enquiry</option>
                      <option value="booking">Booking Assistance</option>
                      <option value="pricing">Pricing Enquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </label>

                  <label>
                    Your Message
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      rows="5"
                      required
                    />
                  </label>

                  {error && (
                    <p style={{ color: "red" }}>{error}</p>
                  )}

                  <button
                    type="submit"
                    className="contact-submit"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit Enquiry"}
                    {!loading && <Send size={17} />}
                  </button>
                </form>
              </>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        Created by WebNexa
      </footer>
    </div>
  );
}

export default Contact;
