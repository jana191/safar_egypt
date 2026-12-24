const express = require("express");
const path = require("path");

const toursRoutes = require("./routes/tours.routes");
const bookingsRoutes = require("./routes/bookings.routes");
const paymentsRoutes = require("./routes/payments.routes");

const app = express();

app.use(express.json());

// Serve only the frontend folders (never the project root: it contains backend/.env)
for (const folder of ["shared", "tour_discovery_home", "tour_details", "booking_checkout"]) {
    app.use(`/${folder}`, express.static(path.join(__dirname, "../..", folder)));
}

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Safar Egypt API"
    });
});

app.use("/api/tours", toursRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/payments", paymentsRoutes);

module.exports = app;