const express = require("express");
const router = express.Router();

const pool = require("../config/db");

router.get("/", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM Tours ORDER BY id"
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.error("Error fetching tours:", error.message);

        res.status(500).json({
            message: "Failed to fetch tours"
        });
    }
});
router.get("/:id", async (req, res) => {
    try {
        const tourId = Number(req.params.id);

        if (!Number.isSafeInteger(tourId) || tourId <= 0) {
            return res.status(400).json({
                message: "Invalid tour ID"
            });
        }

        const tourResult = await pool.query(
            "SELECT * FROM Tours WHERE id = $1",
            [tourId]
        );

        if (tourResult.rows.length === 0) {
            return res.status(404).json({
                message: "Tour not found"
            });
        }

        const daysResult = await pool.query(
            "SELECT * FROM Tour_Days WHERE tour_id = $1 ORDER BY day_number",
            [tourId]
        );

        res.status(200).json({
            ...tourResult.rows[0],
            itinerary: daysResult.rows
        });

    } catch (error) {
        console.error("Error fetching tour details:", error.message);

        res.status(500).json({
            message: "Failed to fetch tour details"
        });
    }
});

module.exports = router;
