require("dotenv").config({ quiet: true });

const request = require("supertest");
const app = require("../src/app");
const pool = require("../src/config/db");

describe("Safar Egypt Booking API", () => {
    test("POST /api/bookings rejects empty data", async () => {
        const response = await request(app)
            .post("/api/bookings")
            .send({});

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid booking data");
    });

    test("POST /api/bookings rejects invalid number of people", async () => {
        const response = await request(app)
            .post("/api/bookings")
            .send({
                tour_id: 1,
                full_name: "Test Customer",
                email: "test@example.com",
                phone: "01012345678",
                number_of_people: 0
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid booking data");
    });

    test("GET /api/bookings/abc rejects invalid ID", async () => {
        const response = await request(app)
            .get("/api/bookings/abc");

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid booking ID");
    });
});

afterAll(async () => {
    await pool.end();
});
