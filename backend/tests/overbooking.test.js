require("dotenv").config({ quiet: true });

if (process.env.DB_NAME !== "safar_egypt_test") {
    throw new Error("Overbooking test must use safar_egypt_test");
}

const request = require("supertest");
const app = require("../src/app");
const pool = require("../src/config/db");

describe("Overbooking Prevention", () => {
    let tourId;

    beforeAll(async () => {
        const database = await pool.query(
            "SELECT current_database() AS name"
        );

        if (database.rows[0].name !== "safar_egypt_test") {
            throw new Error("Wrong test database");
        }

        const result = await pool.query(
            `INSERT INTO Tours (
                name,
                duration_nights,
                duration_days,
                start_location,
                end_location,
                price_per_person,
                currency_code,
                total_capacity,
                available_slots,
                description
            )
            VALUES (
                'Overbooking Test Tour',
                2, 3, 'Cairo', 'Cairo',
                100, 'USD', 12, 12,
                'Temporary tour for automated testing'
            )
            RETURNING id`
        );

        tourId = result.rows[0].id;
    });

    test("Concurrent bookings cannot exceed available capacity", async () => {
        const booking1 = {
            tour_id: tourId,
            full_name: "Concurrent Customer One",
            email: `concurrent1-${tourId}@example.com`,
            phone: "01011111111",
            number_of_people: 8
        };

        const booking2 = {
            tour_id: tourId,
            full_name: "Concurrent Customer Two",
            email: `concurrent2-${tourId}@example.com`,
            phone: "01022222222",
            number_of_people: 8
        };

        const responses = await Promise.all([
            request(app)
                .post("/api/bookings")
                .send(booking1)
                .timeout({ response: 5000, deadline: 10000 }),

            request(app)
                .post("/api/bookings")
                .send(booking2)
                .timeout({ response: 5000, deadline: 10000 })
        ]);

        const statuses = responses
            .map(response => response.statusCode)
            .sort((a, b) => a - b);

        expect(statuses).toEqual([201, 409]);

        const result = await pool.query(
            "SELECT available_slots FROM Tours WHERE id = $1",
            [tourId]
        );

        expect(result.rows[0].available_slots).toBe(4);
    }, 20000);

    afterAll(async () => {
        try {
            if (tourId) {
                await pool.query(
                    `DELETE FROM Payments
                     WHERE booking_id IN (
                         SELECT id FROM Bookings
                         WHERE tour_id = $1
                     )`,
                    [tourId]
                );

                await pool.query(
                    "DELETE FROM Bookings WHERE tour_id = $1",
                    [tourId]
                );

                await pool.query(
                    "DELETE FROM Tours WHERE id = $1",
                    [tourId]
                );

                await pool.query(
                    `DELETE FROM Customers
                     WHERE email = ANY($1)`,
                    [[
                        `concurrent1-${tourId}@example.com`,
                        `concurrent2-${tourId}@example.com`
                    ]]
                );
            }
        } finally {
            await pool.end();
        }
    });
});