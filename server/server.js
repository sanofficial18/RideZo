
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Backend home route
app.get("/", (req, res) => {
  res.send("RideZo Backend is running!");
});

// Database connection test
app.get("/api/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      success: true,
      message: "RideZo database connected successfully!",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// Save booking
app.post("/api/bookings", async (req, res) => {
  try {
    const {
      name,
      phone,
      carId,
      carName,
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
    } = req.body;

    if (
      !name || !phone || !carId || !carName ||
      !bookingType || !pickup || !date || !time ||
      !Number.isFinite(Number(totalFare)) ||
      Number(totalFare) <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required booking details.",
      });
    }

    if (!["driver", "self-drive"].includes(bookingType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking type.",
      });
    }

    const result = await pool.query(
      `INSERT INTO bookings (
        customer_name,
        customer_phone,
        car_id,
        car_name,
        service_type,
        pickup_location,
        drop_location,
        booking_date,
        pickup_time,
        distance_km,
        rental_days,
        total_amount,
        advance_amount,
        balance_amount
      )
      VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11, $12, $13, $14
      )
      RETURNING id, created_at`,
      [
        name,
        phone,
        String(carId),
        carName,
        bookingType,
        pickup,
        bookingType === "driver" ? drop : null,
        date,
        time,
        bookingType === "driver" ? Number(distance) : null,
        bookingType === "self-drive" ? Number(days) : null,
        Number(totalFare),
        Number(advance),
        Number(balance),
      ]
    );

    res.status(201).json({
      success: true,
      message: "Booking details saved successfully.",
      bookingId: result.rows[0].id,
      createdAt: result.rows[0].created_at,
    });
  } catch (error) {
    console.error("Booking API error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to save booking.",
    });
  }
});

// Save contact enquiry
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required fields.",
      });
    }

    const result = await pool.query(
      `INSERT INTO contact_enquiries
       (name, email, phone, subject, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, created_at`,
      [name, email, phone || null, subject, message]
    );

    res.status(201).json({
      success: true,
      message: "Your enquiry has been saved.",
      enquiryId: result.rows[0].id,
    });
  } catch (error) {
    console.error("Contact API error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to save enquiry.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`RideZo server running on port ${PORT}`);
});
