const pool = require("../config/db");
const { calculateTotalPrice } = require("./pricing.service");

async function createBooking(data) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // 1. Lock the selected tour
        const tourResult = await client.query(
            "SELECT * FROM Tours WHERE id = $1 FOR UPDATE",
            [data.tour_id]
        );

        if (tourResult.rows.length === 0) {
            const error = new Error("Tour not found");
            error.status = 404;
            throw error;
        }

        const tour = tourResult.rows[0];

        // 2. Check available seats
        if (tour.available_slots < data.number_of_people) {
            const error = new Error("Not enough available slots");
            error.status = 409;
            throw error;
        }

        // 3. Find or create customer
        const customerResult = await client.query(
            `INSERT INTO Customers (full_name, email, phone)
             VALUES ($1, $2, $3)
             ON CONFLICT (email)
             DO UPDATE SET
                full_name = EXCLUDED.full_name,
                phone = EXCLUDED.phone
             RETURNING id`,
            [data.full_name, data.email, data.phone]
        );

        const customerId = customerResult.rows[0].id;

        // 4. Calculate price from database
        const totalPrice = calculateTotalPrice(
            Number(tour.price_per_person),
            data.number_of_people
        );

        // 5. Create pending booking
        const bookingResult = await client.query(
            `INSERT INTO Bookings
             (customer_id, tour_id, number_of_people,
              price_per_person, total_price, currency_code, status)
             VALUES ($1, $2, $3, $4, $5, $6, 'pending')
             RETURNING *`,
            [
                customerId,
                data.tour_id,
                data.number_of_people,
                tour.price_per_person,
                totalPrice,
                tour.currency_code
            ]
        );

        // 6. Reserve seats
        await client.query(
            `UPDATE Tours
             SET available_slots = available_slots - $1
             WHERE id = $2`,
            [data.number_of_people, data.tour_id]
        );

        await client.query("COMMIT");

        return bookingResult.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
}

async function getBookingById(id) {
    const result = await pool.query(
        `SELECT
            b.id,
            b.tour_id,
            t.name AS tour_name,
            c.full_name,
            c.email,
            c.phone,
            b.number_of_people,
            b.price_per_person,
            b.total_price,
            b.currency_code,
            b.status,
            b.booking_date
         FROM Bookings b
         JOIN Tours t ON b.tour_id = t.id
         JOIN Customers c ON b.customer_id = c.id
         WHERE b.id = $1`,
        [id]
    );

    if (result.rows.length === 0) {
        const error = new Error("Booking not found");
        error.status = 404;
        throw error;
    }

    return result.rows[0];
}

module.exports = { createBooking, getBookingById };