const pool = require("../config/db");

async function processPayment(data) {
    const client = await pool.connect();
    let transactionActive = false;

    try {
        await client.query("BEGIN");
        transactionActive = true;

        // 1. Lock booking to prevent concurrent updates
        const bookingResult = await client.query(
            `SELECT *
             FROM Bookings
             WHERE id = $1
             FOR UPDATE`,
            [data.booking_id]
        );

        if (bookingResult.rows.length === 0) {
            const error = new Error("Booking not found");
            error.status = 404;
            throw error;
        }

        const booking = bookingResult.rows[0];

        // 2. Prevent duplicate payment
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

        // 3. Check expiration using PostgreSQL time
        const expirationResult = await client.query(
            `SELECT booking_date <= NOW() - INTERVAL '15 minutes'
                    AS is_expired
             FROM Bookings
             WHERE id = $1`,
            [booking.id]
        );

        const isExpired = expirationResult.rows[0].is_expired;

        // 4. Cancel expired booking and restore seats
        if (isExpired) {
            await client.query(
                `UPDATE Bookings
                 SET status = 'cancelled'
                 WHERE id = $1`,
                [booking.id]
            );

            await client.query(
                `UPDATE Tours
                 SET available_slots = available_slots + $1
                 WHERE id = $2`,
                [booking.number_of_people, booking.tour_id]
            );

            await client.query("COMMIT");
            transactionActive = false;

            const error = new Error("Booking expired");
            error.status = 409;
            throw error;
        }

        // 5. Determine mock payment result
        const paymentStatus =
            data.result === "success" ? "succeeded" : "failed";

        // 6. Record mock payment
        const paymentResult = await client.query(
            `INSERT INTO Payments
             (
                 booking_id,
                 amount,
                 currency_code,
                 payment_method,
                 transaction_reference,
                 status,
                 paid_at
             )
             VALUES (
                 $1,
                 $2,
                 $3,
                 'mock',
                 $4,
                 $5,
                 CASE
                     WHEN $5::VARCHAR = 'succeeded'
                     THEN CURRENT_TIMESTAMP
                     ELSE NULL
                 END
             )
             RETURNING *`,
            [
                booking.id,
                booking.total_price,
                booking.currency_code,
                `MOCK-${booking.id}-${Date.now()}`,
                paymentStatus
            ]
        );

        // 7. Confirm booking after successful payment
        if (paymentStatus === "succeeded") {
            await client.query(
                `UPDATE Bookings
                 SET status = 'confirmed'
                 WHERE id = $1`,
                [booking.id]
            );
        } else {
            // 8. Cancel booking after failed payment
            await client.query(
                `UPDATE Bookings
                 SET status = 'cancelled'
                 WHERE id = $1`,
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
        transactionActive = false;

        return {
            payment: paymentResult.rows[0],
            booking_status:
                paymentStatus === "succeeded"
                    ? "confirmed"
                    : "cancelled"
        };

    } catch (error) {
        if (transactionActive) {
            await client.query("ROLLBACK");
        }

        throw error;

    } finally {
        client.release();
    }
}

module.exports = { processPayment };