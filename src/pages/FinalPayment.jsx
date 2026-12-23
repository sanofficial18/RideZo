
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import "./FinalPayment.css";

function FinalPayment() {
  const navigate = useNavigate();
  const location = useLocation();
  const booking = location.state?.booking;

  const [paid, setPaid] = useState(false);

  if (!booking) {
    return (
      <section className="final-payment-page">
        <h2>Payment details not found</h2>
        <p>Please complete a demo booking first.</p>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </section>
    );
  }

  if (paid) {
    return (
      <section className="final-payment-page">
        <div className="final-payment-card">
          <div className="final-success-icon">
            <CheckCircle2 size={32} />
          </div>

          <span className="booking-label">RIDEZO FINAL PAYMENT</span>
          <h1>Payment Completed!</h1>
          <p>Your demo payment journey is complete.</p>

          <div className="final-payment-details">
            <p><strong>Booking Reference:</strong> {booking.bookingReference}</p>
            <p><strong>Vehicle:</strong> {booking.carName}</p>
            <p><strong>Total Fare:</strong> ₹{Number(booking.totalFare).toLocaleString("en-IN")}</p>
            <p><strong>Advance (30%):</strong> ₹{Number(booking.advance).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</p>
            <p><strong>Final Balance (70%):</strong> ₹{Number(booking.balance).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</p>
            <hr />
            <p><strong>Final Payment Status:</strong> Demo Payment Simulated</p>
            <p><strong>Outstanding Balance:</strong> ₹0</p>
          </div>

          <p className="final-demo-note">
            Demo only. No real money was collected and this is not a
            confirmed vehicle reservation.
          </p>

          <button
            className="final-payment-button"
            onClick={() => navigate("/")}
          >
            Back to RideZo Home
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="final-payment-page">
      <button
        className="final-back-button"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={18} /> Back to Tracking
      </button>

      <div className="final-payment-card">
        <span className="booking-label">RIDEZO DEMO CHECKOUT</span>
        <h1>Complete Your <span>Payment.</span></h1>
        <p>Your trip is completed. Review the remaining balance.</p>

        <div className="final-payment-details">
          <p><strong>Booking Reference:</strong> {booking.bookingReference}</p>
          <p><strong>Vehicle:</strong> {booking.carName}</p>
          <p><strong>Booking Type:</strong> {booking.bookingType}</p>
          <hr />
          <p><strong>Total Estimated Fare:</strong> ₹{Number(booking.totalFare).toLocaleString("en-IN")}</p>
          <p><strong>Advance Already Simulated (30%):</strong> ₹{Number(booking.advance).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</p>
          <div className="final-balance">
            <span>Remaining Balance (70%)</span>
            <strong>
              ₹{Number(booking.balance).toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              })}
            </strong>
          </div>
        </div>

        <p className="final-demo-note">
          This is a simulated final payment. No real money will be charged.
        </p>

        <button
          className="final-payment-button"
          onClick={() => setPaid(true)}
        >
          Simulate Final Payment
        </button>

        <p className="final-secure-note">
          Demo environment · No payment gateway connected
        </p>
      </div>
    </section>
  );
}

export default FinalPayment;
