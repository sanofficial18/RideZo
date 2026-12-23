
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Users, Fuel, ShieldCheck } from "lucide-react";
import { cars } from "../data/cars";
import "./CarDetails.css";

function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const car = cars.find((item) => String(item.id) === id);

  if (!car) {
    return (
      <div className="car-not-found">
        <h2>Car not found</h2>
        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <section className="car-details-page">
      <button
        className="back-button"
        onClick={() => navigate("/")}
      >
        <ArrowLeft size={18} /> Back to Cars
      </button>

      <div className="car-details-container">
        <div className="car-details-image">
          <img src={car.image} alt={car.name} />
        </div>

        <div className="car-details-content">
          <span className="details-category">{car.category}</span>

          <h1>{car.name}</h1>

          <div className="details-feature">
            <span><Users size={18} /> {car.seats} Seats</span>
            <span><Fuel size={18} /> Vehicle information</span>
            <span><ShieldCheck size={18} /> Booking support</span>
          </div>

          <h3>Choose Your Ride</h3>

          <div className="details-pricing">
            <div className="price-option">
              <h4>With Driver</h4>
              <h2>₹{car.driverPrice}<small>/km</small></h2>
              <p>Enjoy a comfortable chauffeur-driven ride.</p>
              <button onClick={() => navigate(`/booking/${car.id}?type=driver`)}>
                Book with Driver
              </button>
            </div>

            <div className="price-option">
              <h4>Self Drive</h4>
              <h2>₹{car.selfDrivePrice}<small>/day</small></h2>
              <p>Enjoy the freedom of driving yourself.</p>
              <button onClick={() => navigate(`/booking/${car.id}?type=self-drive`)}>
                Choose Self Drive
              </button>
            </div>
          </div>

          <p className="demo-price-note">
            Demo prices only. Final pricing and vehicle availability
            are subject to confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}

export default CarDetails;
