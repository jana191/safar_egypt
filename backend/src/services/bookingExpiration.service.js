const pool = require("../config/db");

async function expirePendingBookings() {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Lock expired pending bookings
        const expiredResult = await client.query(
            `SELECT id, tour_id, number_of_people
             FROM Bookings
             WHERE status = 'pending'
             AND booking_date <= NOW() - INTERVAL '15 minutes'
             FOR UPDATE SKIP LOCKED`
        );

        for (const booking of expiredResult.rows) {

            // Cancel the expired booking
            await client.query(
                `UPDATE Bookings
                 SET status = 'cancelled'
                 WHERE id = $1 AND status = 'pending'`,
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

        return expiredResult.rows.length;

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
}

module.exports = { expirePendingBookings };