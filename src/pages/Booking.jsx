
import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, MapPin, User, Phone } from "lucide-react";
import { cars } from "../data/cars";
import "./Booking.css";

function Booking() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const car = cars.find((item) => String(item.id) === id);

  const initialType = searchParams.get("type") === "self-drive"
    ? "self-drive"
    : "driver";

  const [bookingType, setBookingType] = useState(initialType);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [distance, setDistance] = useState(100);
  const [days, setDays] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const [bookingReference, setBookingReference] = useState("");

  if (!car) {
    return (
      <div className="booking-page">
        <h2>Car not found</h2>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  const totalFare = bookingType === "driver"
    ? Number(distance) * car.driverPrice
    : Number(days) * car.selfDrivePrice;

  const advance = totalFare * 0.30;
  const balance = totalFare * 0.70;

 
const handleSubmit = async (event) => {
  event.preventDefault();

  const reference = `RZ-${Date.now().toString().slice(-8)}`;

  try {
    const response = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        phone,
        carId: car.id,
        carName: car.name,
        bookingType,
        pickup,
        drop,
        date,
        time,
        distance,
        days,
        totalFare,
        advance,
        balance,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to save booking.");
    }

    setBookingReference(reference);
    setSubmitted(true);
  } catch (error) {
    console.error("Booking submission error:", error);
    alert(error.message || "Could not connect to the RideZo server.");
  }
};


if (submitted && !paymentCompleted) {
  return (
    <section className="booking-page">
      <button
        className="booking-back"
        onClick={() => setSubmitted(false)}
      >
        <ArrowLeft size={18} /> Back to Booking
      </button>

      <div className="payment-card">
        <span className="booking-label">RIDEZO DEMO CHECKOUT</span>
        <h1>Complete Your <span>Booking.</span></h1>
        <p>Review your booking amount before proceeding.</p>

        <div className="payment-car">
          <img src={car.image} alt={car.name} />
          <div>
            <h3>{car.name}</h3>
            <p>{bookingType === "driver" ? "With Driver" : "Self Drive"}</p>
          </div>
        </div>

        <div className="payment-breakdown">
          <div>
            <span>Total Estimated Fare</span>
            <strong>₹{totalFare.toLocaleString("en-IN")}</strong>
          </div>

          <div>
            <span>Advance Payment (30%)</span>
            <strong>
              ₹{advance.toLocaleString("en-IN", {
                maximumFractionDigits: 2
              })}
            </strong>
          </div>

          <div>
            <span>Remaining Balance (70%)</span>
            <strong>
              ₹{balance.toLocaleString("en-IN", {
                maximumFractionDigits: 2
              })}
            </strong>
          </div>
        </div>

        <div className="demo-payment-notice">
          This is a simulated payment. No real money will be charged.
        </div>

        <button
          className="booking-submit"
          onClick={() => setPaymentCompleted(true)}
        >
          Simulate Successful Payment
        </button>

        <p className="payment-secure-note">
          Demo environment · No payment gateway connected
        </p>
      </div>
    </section>
  );
}


if (paymentCompleted) {
  return (
    <section className="booking-page receipt-page">
      <div className="booking-success professional-receipt">

        <div className="receipt-brand">
          <img
            src="/images/ridezo-logo.webp"
            alt="RideZo Logo"
          />
          <span>Tap. Book. Go.</span>
        </div>

        <div className="success-icon">✓</div>

        <span className="booking-label">
          BOOKING CONFIRMATION RECEIPT
        </span>

        <h1>Payment Successful!</h1>

        <p className="receipt-subtitle">
          Thank you for choosing RideZo.
        </p>

        <div className="receipt-reference">
          <span>BOOKING REFERENCE</span>
          <strong>{bookingReference}</strong>
          <span>
            Receipt Date: {new Date().toLocaleDateString("en-IN")}
          </span>
        </div>

        <div className="success-summary">
          <h3>Customer Information</h3>
          <p><strong>Customer:</strong> {name}</p>
          <p><strong>Mobile:</strong> {phone}</p>

          <hr />

          <h3>Journey Information</h3>
          <p><strong>Car:</strong> {car.name}</p>
          <p>
            <strong>Booking Type:</strong>{" "}
            {bookingType === "driver" ? "With Driver" : "Self Drive"}
          </p>
          <p><strong>Pickup:</strong> {pickup}</p>

          {bookingType === "driver" && (
            <p><strong>Drop:</strong> {drop}</p>
          )}

          <p><strong>Pickup Date:</strong> {date}</p>
          <p><strong>Pickup Time:</strong> {time}</p>

          {bookingType === "driver" ? (
            <p><strong>Estimated Distance:</strong> {distance} km</p>
          ) : (
            <p><strong>Rental Duration:</strong> {days} day(s)</p>
          )}

          <hr />

          <h3>Payment Information</h3>
          <p>
            <strong>Total Estimated Fare:</strong>{" "}
            ₹{totalFare.toLocaleString("en-IN")}
          </p>
          <p>
            <strong>Advance (30%):</strong>{" "}
            ₹{advance.toLocaleString("en-IN", {
              maximumFractionDigits: 2
            })}
          </p>
          <p>
            <strong>Remaining Balance (70%):</strong>{" "}
            ₹{balance.toLocaleString("en-IN", {
              maximumFractionDigits: 2
            })}
          </p>
          <p>
            <strong>Payment Status:</strong>{" "}
            Demo Payment Simulated
          </p>
        </div>

        <p className="demo-notice">
          This is a demonstration receipt. No real payment was collected,
          and no vehicle reservation has been confirmed.
        </p>

        <div className="receipt-actions">
          <button
            className="booking-submit"
            onClick={() => window.print()}
          >
            Print / Save as PDF
          </button>

            <button
            className="booking-submit"
            onClick={() =>
                navigate("/tracking", {
                state: {
                    booking: {
                    bookingReference,
                    carName: car.name,
                    carImage: car.image,
                    bookingType:
                        bookingType === "driver" ? "With Driver" : "Self Drive",
                    pickup,
                    drop: bookingType === "driver" ? drop : "",
                    balance,
                    totalFare,
                    advance,
                    },
                },
                })
            }
            >
            Track Demo Trip
            </button>


          <button
            className="receipt-home-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>

        <p className="receipt-footer">
          RideZo · Tap. Book. Go.
        </p>
      </div>
    </section>
  );
}


  return (
    <section className="booking-page">
      <button className="booking-back" onClick={() => navigate(`/car/${car.id}`)}>
        <ArrowLeft size={18} /> Back to Car Details
      </button>

      <div className="booking-heading">
        <span className="booking-label">RIDEZO RESERVATION</span>
        <h1>Book Your <span>Ride.</span></h1>
        <p>Enter your details to prepare your booking estimate.</p>
      </div>

      <div className="booking-layout">
        <form className="booking-form" onSubmit={handleSubmit}>
          <h2>Your Details</h2>

          <label>
            <span><User size={16} /> Full Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </label>

          <label>
            <span><Phone size={16} /> Mobile Number</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter 10-digit mobile number"
              pattern="[6-9][0-9]{9}"
              title="Enter a valid 10-digit Indian mobile number"
              required
            />
          </label>

          <h2>Trip Details</h2>

          <label>
            <span><MapPin size={16} /> Pickup Location</span>
            <input
              type="text"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="Enter pickup location"
              required
            />
          </label>

          {bookingType === "driver" && (
            <label>
              <span><MapPin size={16} /> Drop Location</span>
              <input
                type="text"
                value={drop}
             onChange={(e) => setDrop(e.target.value)}
                placeholder="Enter drop location"
                required
              />
            </label>
          )}

          <div className="booking-two-columns">
            <label>
              <span><CalendarDays size={16} /> Pickup Date</span>
              <input
                type="date"
                value={date}
                min={new Date().toLocaleDateString("en-CA")}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </label>

            <label>
              <span>Pickup Time</span>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </label>
          </div>

          <h2>Choose Booking Type</h2>

          <div className="booking-type-options">
            <button
              type="button"
              className={bookingType === "driver" ? "type-option selected" : "type-option"}
              onClick={() => setBookingType("driver")}
            >
              With Driver
            </button>

            <button
              type="button"
              className={bookingType === "self-drive" ? "type-option selected" : "type-option"}
              onClick={() => setBookingType("self-drive")}
            >
              Self Drive
            </button>
          </div>

          {bookingType === "driver" ? (
            <label>
              <span>Estimated Distance (km)</span>
              <input
                type="number"
                min="1"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                required
              />
            </label>
          ) : (
            <label>
              <span>Rental Duration (days)</span>
              <input
                type="number"
                min="1"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                required
              />
            </label>
          )}

          <button type="submit" className="booking-submit">
            Review Booking Estimate
          </button>
        </form>

        <aside className="booking-summary">
          <img src={car.image} alt={car.name} />
          <span className="booking-label">YOUR SELECTED CAR</span>
          <h2>{car.name}</h2>
          <p>{car.category} · {car.seats} seats</p>

          <div className="summary-line">
            <span>Booking type</span>
            <strong>{bookingType === "driver" ? "With Driver" : "Self Drive"}</strong>
          </div>

          <div className="summary-line">
            <span>Rate</span>
            <strong>
              ₹{bookingType === "driver" ? car.driverPrice : car.selfDrivePrice.toLocaleString("en-IN")}
              {bookingType === "driver" ? "/km" : "/day"}
            </strong>
          </div>

          <div className="summary-line">
            <span>Estimated fare</span>
            <strong>₹{totalFare.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong>
          </div>

          <hr />

          <div className="summary-line">
            <span>Advance (30%)</span>
            <strong>₹{advance.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong>
          </div>

          <div className="summary-line">
            <span>Balance (70%)</span>
            <strong>₹{balance.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong>
          </div>

          <p className="demo-notice">
            Demo estimate only. Taxes, extra charges, actual availability and final tariffs require client confirmation.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default Booking;
