const paymentService = require("../services/payment.service");

const processPayment = async (req, res) => {
    try {
        const { booking_id, result } = req.body || {};

        if (
            !Number.isSafeInteger(booking_id) ||
            booking_id <= 0 ||
            !["success", "failure"].includes(result)
        ) {
            return res.status(400).json({
                message: "Invalid payment data"
            });
        }

        const payment = await paymentService.processPayment({
            booking_id,
            result
        });

        return res.status(200).json(payment);

    } catch (error) {
        console.error("Payment error:", error.message);

        return res.status(error.status || 500).json({
            message: error.status
                ? error.message
                : "Failed to process payment"
        });
    }
};

module.exports = { processPayment };