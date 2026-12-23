# Safar Egypt - API Contract

## Overview

Backend: Node.js + Express.js  
Database: PostgreSQL  
Data Format: JSON  
Local Base URL: http://localhost:3000

All prices are calculated by the Backend using database values.

---

## 1. Get All Tours

**Method:** GET  
**Endpoint:** /api/tours

### Request
No request body.

### Success Response: 200 OK

Returns an array of tours.

Example:

```json
[
  {
    "id": 1,
    "name": "3-night Dahabia Cruise",
    "duration_nights": 3,
    "duration_days": 4,
    "start_location": "Aswan",
    "end_location": "Luxor",
    "price_per_person": "480.00",
    "currency_code": "USD",
    "total_capacity": 16,
    "available_slots": 15,
    "description": "A 3-night Nile cruise from Aswan to Luxor."
  }
]
```

### Errors
- 500: Failed to fetch tours

---

## 2. Get Tour Details

**Method:** GET  
**Endpoint:** /api/tours/:id

### Request
Tour ID in URL.

Example:

GET /api/tours/1

### Success Response: 200 OK

```json
{
  "id": 1,
  "name": "3-night Dahabia Cruise",
  "price_per_person": "480.00",
  "currency_code": "USD",
  "available_slots": 15,
  "itinerary": [
    {
      "id": 1,
      "tour_id": 1,
      "day_number": 1,
      "location": "Aswan",
      "title": "Philae Temple & Boarding",
      "description": "Morning pickup and temple visit."
    }
  ]
}
```

The actual response includes the remaining tour fields
and all available itinerary days.

### Errors
- 400: Invalid tour ID
- 404: Tour not found
- 500: Failed to fetch tour details

---

## 3. Create Booking

**Method:** POST  
**Endpoint:** /api/bookings

### Request Body

```json
{
  "tour_id": 1,
  "full_name": "Test Customer",
  "email": "customer@example.com",
  "phone": "01012345678",
  "number_of_people": 2
}
```

### Success Response: 201 Created

```json
{
  "id": 5,
  "customer_id": 3,
  "tour_id": 1,
  "number_of_people": 2,
  "price_per_person": "480.00",
  "total_price": "960.00",
  "currency_code": "USD",
  "status": "pending",
  "booking_date": "2026-12-23T12:00:00.000Z"
}
```

The IDs and booking date are illustrative.

### Business Rules

- The Backend validates customer information.
- Number of people must be a positive integer.
- Price is calculated from PostgreSQL.
- Available seats are checked before booking.
- PostgreSQL transactions and row locks prevent overbooking.
- Seats are reserved when a pending booking is created.
- A pending booking is not yet confirmed.

### Errors
- 400: Invalid booking data
- 404: Tour not found
- 409: Not enough available slots
- 500: Failed to create booking

---

## 4. Process Mock Payment

**Method:** POST  
**Endpoint:** /api/payments

This endpoint simulates payment.
No real money is charged.

### Request Body

Successful payment:

```json
{
  "booking_id": 5,
  "result": "success"
}
```

Failed payment:

```json
{
  "booking_id": 5,
  "result": "failure"
}
```

### Successful Payment Response: 200 OK

```json
{
  "payment": {
    "id": 3,
    "booking_id": 5,
    "amount": "960.00",
    "currency_code": "USD",
    "payment_method": "mock",
    "transaction_reference": "MOCK-5-123456789",
    "status": "succeeded",
    "created_at": "2026-12-23T12:01:00.000Z",
    "paid_at": "2026-12-23T12:01:00.000Z"
  },
  "booking_status": "confirmed"
}
```

### Failed Payment Response: 200 OK

The response contains:
- payment.status: failed
- booking_status: cancelled

Reserved seats are restored after failed payment.

### Expired Booking Response: 409 Conflict

```json
{
  "message": "Booking expired"
}
```

Pending bookings expire after 15 minutes.

### Other Errors
- 400: Invalid payment data
- 404: Booking not found
- 409: Booking already confirmed
- 409: Booking is cancelled
- 500: Failed to process payment

### Important Notes

- Do not send real card numbers or CVV.
- The Frontend must not confirm bookings itself.
- Confirmation depends on the Backend response.
- The current mock payment API accepts a simulated result.
- Repeated payments for confirmed bookings are rejected.

---

## 5. Get Booking Details

**Method:** GET  
**Endpoint:** /api/bookings/:id

### Request
Booking ID in URL.

Example:

GET /api/bookings/1

### Success Response: 200 OK

```json
{
  "id": 1,
  "tour_id": 1,
  "tour_name": "3-night Dahabia Cruise",
  "full_name": "Test Customer",
  "email": "test.booking1@example.com",
  "phone": "01012345678",
  "number_of_people": 1,
  "price_per_person": "480.00",
  "total_price": "480.00",
  "currency_code": "USD",
  "status": "confirmed",
  "booking_date": "2026-12-22T20:57:10.111Z"
}
```

### Errors
- 400: Invalid booking ID
- 404: Booking not found
- 500: Failed to fetch booking

---

## Booking Status Values

- pending: Booking created, waiting for payment.
- confirmed: Mock payment succeeded.
- cancelled: Payment failed or booking expired.

## Payment Status Values

- pending
- succeeded
- failed
- refunded

## Frontend Integration Notes

Use JavaScript fetch() to call the Backend.

Example:

```javascript
const response = await fetch(
  "http://localhost:3000/api/tours"
);

if (!response.ok) {
  throw new Error("Failed to load tours");
}

const tours = await response.json();
console.log(tours);
```

Frontend and Backend must agree on the final JSON contract
before integration.

## Security and Current Limitations

- This is a local university project using mock payments.
- Booking details currently have no authentication protection.
- Do not expose customer information publicly.
- Do not store card numbers or CVV.
- The payment webhook is not implemented.
- CORS configuration may be needed if Frontend and Backend
  run on different local origins.