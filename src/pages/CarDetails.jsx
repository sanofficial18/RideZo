
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  Fuel,
  ShieldCheck,
  Settings2,
  CheckCircle2,
  CarFront,
} from "lucide-react";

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
        onClick={() => navigate("/cars")}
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

          {/* Basic vehicle information */}
          <div className="details-feature">
            <span>
              <Users size={18} />
              {car.seats} Seats
            </span>

            <span>
              <Fuel size={18} />
              {car.fuel || "Not specified"}
            </span>

            <span>
              <Settings2 size={18} />
              {car.transmission || "Not specified"}
            </span>
          </div>

          {/* Vehicle features */}
          <div className="car-specifications">
            <h3>
              <CarFront size={21} />
              Vehicle Features
            </h3>

            <div className="car-features-grid">
              {car.features?.map((feature, index) => (
                <div className="car-feature-item" key={index}>
                  <CheckCircle2 size={18} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Suitable uses */}
          <div className="car-suitable-section">
            <h3>Suitable For</h3>
            <p>
              {car.suitableFor || "General travel and comfortable rides."}
            </p>
          </div>

          {/* Existing pricing section */}
          <h3>Choose Your Ride</h3>

          <div className="details-pricing">
            <div className="price-option">
              <h4>With Driver</h4>

              <h2>
                ₹{car.driverPrice}
                <small>/km</small>
              </h2>

              <p>
                Enjoy a comfortable chauffeur-driven ride.
              </p>

              <button
                onClick={() =>
                  navigate(`/booking/${car.id}?type=driver`)
                }
              >
                Book with Driver
              </button>
            </div>

            <div className="price-option">
              <h4>Self Drive</h4>

              <h2>
                ₹{car.selfDrivePrice}
                <small>/day</small>
              </h2>

              <p>
                Enjoy the freedom of driving yourself.
              </p>

              <button
                onClick={() =>
                  navigate(`/booking/${car.id}?type=self-drive`)
                }
              >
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
