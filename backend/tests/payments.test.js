require("dotenv").config({ quiet: true });

const request = require("supertest");
const app = require("../src/app");
const pool = require("../src/config/db");

describe("Safar Egypt Payment API", () => {

    test("POST /api/payments rejects empty data", async () => {
        const response = await request(app)
            .post("/api/payments")
            .send({});

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid payment data");
    });

    test("POST /api/payments rejects invalid booking ID", async () => {
        const response = await request(app)
            .post("/api/payments")
            .send({
                booking_id: -1,
                result: "success"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid payment data");
    });

    test("POST /api/payments rejects invalid payment result", async () => {
        const response = await request(app)
            .post("/api/payments")
            .send({
                booking_id: 1,
                result: "unknown"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid payment data");
    });

});

afterAll(async () => {
    await pool.end();
});