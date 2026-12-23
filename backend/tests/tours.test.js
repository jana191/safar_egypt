require("dotenv").config();

const request = require("supertest");
const app = require("../src/app");


const pool = require("../src/config/db");

afterAll(async () => {
    await pool.end();
});


describe("Safar Egypt Tours API", () => {

    test("GET /api/tours should return tours", async () => {
        const response = await request(app).get("/api/tours");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
    });

    test("GET /api/tours/1 should return tour details", async () => {
        const response = await request(app).get("/api/tours/1");

        expect(response.statusCode).toBe(200);
        expect(response.body.id).toBe(1);
        expect(response.body).toHaveProperty("itinerary");
        expect(Array.isArray(response.body.itinerary)).toBe(true);
        expect(response.body.itinerary).toHaveLength(4);
    });

    test("GET /api/tours/abc should return 400", async () => {
        const response = await request(app).get("/api/tours/abc");

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid tour ID");
    });

    test("GET /api/tours/999 should return 404", async () => {
        const response = await request(app).get("/api/tours/999");

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Tour not found");
    });

});