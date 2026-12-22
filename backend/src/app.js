const express = require("express");

const toursRoutes = require("./routes/tours.routes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Safar Egypt API"
    });
});

// Tours API
app.use("/api/tours", toursRoutes);

module.exports = app;