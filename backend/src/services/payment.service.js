const pool = require("../config/db");

async function processPayment(data) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Lock booking to prevent concurrent payment updates
        const bookingResult = await client.query(
            "SELECT * FROM Bookings WHERE id = $1 FOR UPDATE",
            [data.booking_id]
        );

        if (bookingResult.rows.length === 0) {
            const error = new Error("Booking not found");
            error.status = 404;
            throw error;
        }

        const booking = bookingResult.rows[0];

        // Prevent duplicate payment
        if (booking.status === "confirmed") {
            const error = new Error("Booking already confirmed");
            error.status = 409;
            throw error;
        }

        if (booking.status === "cancelled") {
            const error = new Error("Booking is cancelled");
            error.status = 409;
            throw error;
        }

        const paymentStatus =
            data.result === "success" ? "succeeded" : "failed";

        // Record mock payment
        const paymentResult = await client.query(
            `INSERT INTO Payments
             (booking_id, amount, currency_code,
              payment_method, transaction_reference,
              status, paid_at)
             VALUES ($1, $2, $3, 'mock', $4, $5,
                     CASE WHEN $5::VARCHAR = 'succeeded'
                          THEN CURRENT_TIMESTAMP
                          ELSE NULL END)
             RETURNING *`,
            [
                booking.id,
                booking.total_price,
                booking.currency_code,
                `MOCK-${booking.id}-${Date.now()}`,
                paymentStatus
            ]
        );

        if (paymentStatus === "succeeded") {
            // Confirm booking after successful payment
            await client.query(
                "UPDATE Bookings SET status = 'confirmed' WHERE id = $1",
                [booking.id]
            );
        } else {
            // Cancel booking after failed payment
            await client.query(
                "UPDATE Bookings SET status = 'cancelled' WHERE id = $1",
                [booking.id]
            );

            // Restore reserved seats
            await client.query(
                `UPDATE Tours
                 SET available_slots = available_slots + $1
                 WHERE id = $2`,
                [booking.number_of_people, booking.tour_id]
            );
        }

        await client.query("COMMIT");

        return {
            payment: paymentResult.rows[0],
            booking_status:
                paymentStatus === "succeeded"
                    ? "confirmed"
                    : "cancelled"
        };

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
}

module.exports = { processPayment };