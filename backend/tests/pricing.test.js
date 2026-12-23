const { calculateTotalPrice } = require("../src/services/pricing.service");

describe("Pricing Unit Tests", () => {
    test("Calculates price for two people", () => {
        expect(calculateTotalPrice(480, 2)).toBe("960.00");
    });

    test("Calculates price for one person", () => {
        expect(calculateTotalPrice(290, 1)).toBe("290.00");
    });

    test("Rejects zero guests", () => {
        expect(() => calculateTotalPrice(480, 0))
            .toThrow("Invalid pricing data");
    });

    test("Rejects negative price", () => {
        expect(() => calculateTotalPrice(-100, 2))
            .toThrow("Invalid pricing data");
    });

    test("Rejects invalid guest count", () => {
        expect(() => calculateTotalPrice(480, 1.5))
            .toThrow("Invalid pricing data");
    });
});