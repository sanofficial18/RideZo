
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  CarFront,
  MapPin,
  UserRound,
  Navigation,
} from "lucide-react";
import "./TripTracking.css";

const driverStages = [
  "Booking Received",
  "Driver Assigned",
  "Driver On The Way",
  "Ride Started",
  "Ride Completed",
];

const selfDriveStages = [
  "Booking Received",
  "Vehicle Preparation",
  "Vehicle Ready for Pickup",
  "Rental Started",
  "Rental Completed",
];

function TripTracking() {
  const navigate = useNavigate();
  const location = useLocation();

  const booking = location.state?.booking;

  const tripStages =
  booking?.bookingType === "Self Drive"
    ? selfDriveStages
    : driverStages;

  const [currentStage, setCurrentStage] = useState(0);

  if (!booking) {
    return (
      <section className="tracking-page">
        <div className="tracking-card">
          <h2>No booking details found</h2>
          <p>Please complete a demo booking first to view trip tracking.</p>
          <button onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </section>
    );
  }

  const nextStage = () => {
    setCurrentStage((previous) =>
      Math.min(previous + 1, tripStages.length - 1)
    );
  };

  return (
    <section className="tracking-page">
      <button
        className="tracking-back"
        onClick={() => navigate("/")}
      >
        <ArrowLeft size={18} /> Back to Home
      </button>

      <div className="tracking-heading">
        <span className="booking-label">RIDEZO TRIP TRACKING</span>
        <h1>Your Journey <span>Progress.</span></h1>
        <p>Follow your demo journey status below.</p>
      </div>

      <div className="tracking-layout">
        <div className="tracking-card">
          <div className="tracking-reference">
            <span>BOOKING REFERENCE</span>
            <strong>{booking.bookingReference}</strong>
          </div>

          <h2>Trip Status</h2>

          <div className="trip-timeline">
            {tripStages.map((stage, index) => (
              <div
                className={`timeline-item ${
                  index <= currentStage ? "completed" : ""
                }`}
                key={stage}
              >
                <div className="timeline-marker">
                  {index < currentStage ? (
                    <CheckCircle2 size={20} />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>

                <div className="timeline-content">
                  <h3>{stage}</h3>
                  <p>
                    {index < currentStage
                      ? "Completed in demo"
                      : index === currentStage
                      ? "Current demo status"
                      : "Waiting"}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            className="tracking-next-btn"
            onClick={nextStage}
            disabled={currentStage === tripStages.length - 1}
          >
            {currentStage === tripStages.length - 1
              ? "Trip Completed"
              : "Move to Next Demo Stage"}
          </button>

            {currentStage === tripStages.length - 1 && (
            <button
                className="tracking-next-btn"
                onClick={() =>
                navigate("/final-payment", {
                    state: { booking },
                })
                }
            >
                Pay Remaining Balance
            </button>
            )}

          <p className="tracking-demo-note">
            Demo simulation only. No live driver assignment or GPS tracking.
          </p>
        </div>

        <aside className="tracking-summary">
          <img src={booking.carImage} alt={booking.carName} />

          <span className="booking-label">YOUR RIDE</span>
          <h2>{booking.carName}</h2>
          <p>{booking.bookingType}</p>

          <div className="tracking-location">
            <MapPin size={19} />
            <div>
              <span>Pickup Location</span>
              <strong>{booking.pickup}</strong>
            </div>
          </div>

          {booking.drop && (
            <div className="tracking-location">
              <Navigation size={19} />
              <div>
                <span>Drop Location</span>
                <strong>{booking.drop}</strong>
              </div>
            </div>
          )}

          <div className="tracking-location">
            <CarFront size={19} />
            <div>
              <span>Vehicle</span>
              <strong>{booking.carName}</strong>
            </div>
          </div>

          {booking.bookingType === "With Driver" && (
            <div className="tracking-location">
              <UserRound size={19} />
              <div>
                <span>Driver</span>
                <strong>Demo Driver</strong>
              </div>
            </div>
          )}

          <div className="tracking-balance">
            <span>Remaining Balance (70%)</span>
            <strong>
              ₹{Number(booking.balance).toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              })}
            </strong>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default TripTracking;
