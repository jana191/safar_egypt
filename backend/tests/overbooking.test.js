require("dotenv").config({ quiet: true });

if (process.env.DB_NAME !== "safar_egypt_test") {
    throw new Error("Tests must run on safar_egypt_test only");
}

const request = require("supertest");
const app = require("../src/app");
const pool = require("../src/config/db");

const TOUR_ID = 3;
const emails = [
    "concurrent1@example.com",
    "concurrent2@example.com"
];

describe("Overbooking Prevention", () => {
    test("Concurrent bookings cannot exceed available capacity", async () => {
        const original = await pool.query(
            "SELECT available_slots FROM Tours WHERE id = $1",
            [TOUR_ID]
        );

        expect(original.rows).toHaveLength(1);
        expect(original.rows[0].available_slots).toBe(12);

        const booking1 = {
            tour_id: TOUR_ID,
            full_name: "Concurrent Customer One",
            email: emails[0],
            phone: "01011111111",
            number_of_people: 8
        };

        const booking2 = {
            tour_id: TOUR_ID,
            full_name: "Concurrent Customer Two",
            email: emails[1],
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
            .map(r => r.statusCode)
            .sort((a, b) => a - b);

        expect(statuses).toEqual([201, 409]);

        const result = await pool.query(
            "SELECT available_slots FROM Tours WHERE id = $1",
            [TOUR_ID]
        );

        expect(result.rows[0].available_slots).toBe(4);

    }, 20000);

    afterAll(async () => {
        // Remove only bookings created for this test
        await pool.query(
            `DELETE FROM Payments
             WHERE booking_id IN (
                SELECT b.id FROM Bookings b
                JOIN Customers c ON b.customer_id = c.id
                WHERE c.email = ANY($1)
             )`,
            [emails]
        );

        await pool.query(
            `DELETE FROM Bookings
             WHERE customer_id IN (
                SELECT id FROM Customers
                WHERE email = ANY($1)
             )`,
            [emails]
        );

        await pool.query(
            "DELETE FROM Customers WHERE email = ANY($1)",
            [emails]
        );

        await pool.query(
            "UPDATE Tours SET available_slots = 12 WHERE id = $1",
            [TOUR_ID]
        );

        await pool.end();
    });
});