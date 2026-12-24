const bookingService = require("../services/booking.service");

const createBooking = async (req, res) => {
    try {
        const {
            tour_id,
            full_name,
            email,
            phone,
            number_of_people
        } = req.body || {};

        if (
            !Number.isSafeInteger(tour_id) ||
            tour_id <= 0 ||
            typeof full_name !== "string" ||
            !full_name.trim() ||
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            typeof phone !== "string" ||
            !phone.trim() ||
            !Number.isSafeInteger(number_of_people) ||
            number_of_people <= 0
        ) {
            return res.status(400).json({
                message: "Invalid booking data"
            });
        }

        const booking = await bookingService.createBooking({
            tour_id,
            full_name: full_name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            number_of_people
        });

        return res.status(201).json(booking);

    } catch (error) {
        console.error("Booking error:", error.message);

        return res.status(error.status || 500).json({
            message: error.status
                ? error.message
                : "Failed to create booking"
        });
    }
};
const getBookingById = async (req, res) => {
    try {
        const bookingId = Number(req.params.id);

        if (!Number.isSafeInteger(bookingId) || bookingId <= 0) {
            return res.status(400).json({
                message: "Invalid booking ID"
            });
        }

        const booking = await bookingService.getBookingById(bookingId);

        return res.status(200).json(booking);

    } catch (error) {
        console.error("Get booking error:", error.message);

        return res.status(error.status || 500).json({
            message: error.status
                ? error.message
                : "Failed to fetch booking"
        });
    }
};


module.exports = { createBooking, getBookingById };