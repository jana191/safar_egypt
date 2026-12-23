function calculateTotalPrice(pricePerPerson, numberOfPeople) {
    if (
        !Number.isFinite(pricePerPerson) ||
        pricePerPerson < 0 ||
        !Number.isSafeInteger(numberOfPeople) ||
        numberOfPeople <= 0
    ) {
        throw new Error("Invalid pricing data");
    }

    return (pricePerPerson * numberOfPeople).toFixed(2);
}

module.exports = { calculateTotalPrice };