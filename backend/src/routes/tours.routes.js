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

module.exports = router;