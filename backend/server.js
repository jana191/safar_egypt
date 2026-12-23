require("dotenv").config();

const app = require("./src/app");

const {
    expirePendingBookings
} = require("./src/services/bookingExpiration.service");

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`Safar Egypt server running on port ${PORT}`);
});

// Check expired bookings every 60 seconds
const expirationInterval = setInterval(async () => {
    try {
        const count = await expirePendingBookings();

        if (count > 0) {
            console.log(`Expired ${count} pending booking(s)`);
        }
    } catch (error) {
        console.error("Booking expiration error:", error.message);
    }
}, 60 * 1000);

// Graceful shutdown
process.on("SIGINT", () => {
    clearInterval(expirationInterval);

    server.close(() => {
        process.exit(0);
    });
});