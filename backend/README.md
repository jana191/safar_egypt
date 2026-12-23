# Safar Egypt - Backend

## Project Overview

Safar Egypt is a university tour booking web application.

The Backend manages:
- Tour information and itineraries
- Customer bookings
- Tour availability
- Mock payments
- Booking confirmation
- Booking expiration

## Technologies

- Node.js
- Express.js
- PostgreSQL
- pg
- dotenv
- Jest
- Supertest

## Project Structure

```text
backend/
  src/
    config/
      db.js
    controllers/
      booking.controller.js
      payment.controller.js
    routes/
      tours.routes.js
      bookings.routes.js
      payments.routes.js
    services/
      booking.service.js
      bookingExpiration.service.js
      payment.service.js
      pricing.service.js
    app.js
  tests/
  server.js
  package.json
  .env.example
```

## Prerequisites

Install:
- Node.js and npm
- PostgreSQL
- Git

pgAdmin 4 is optional.

## Database Setup

1. Create a PostgreSQL database named `safar_egypt`.
2. Run `database/schema.sql` to create the tables.
3. Run `database/seed.sql` to insert sample tours.

The SQL files are located in the repository's `database` folder.

## Environment Variables

Create a `.env` file inside `backend`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_local_password
DB_NAME=safar_egypt
```

Never commit `.env` or real passwords.

## Installation

Open a terminal inside `backend`:

```powershell
npm.cmd install
```

## Running the Backend

```powershell
node server.js
```

Expected message:

```text
Safar Egypt server running on port 3000
```

## REST API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tours | Get all tours |
| GET | /api/tours/:id | Get tour details and itinerary |
| POST | /api/bookings | Create pending booking |
| GET | /api/bookings/:id | Get booking details |
| POST | /api/payments | Process mock payment |

See `../API_CONTRACT.md` for request and response examples.

## Booking Flow

1. Customer selects a tour.
2. Backend checks available slots.
3. Backend calculates total price.
4. Booking is created with `pending` status.
5. Seats are reserved.
6. Customer completes mock payment.
7. Successful payment confirms the booking.
8. Failed payment cancels the booking and restores seats.

Pending bookings expire after 15 minutes.

## Testing

Run all tests:

```powershell
$env:DB_NAME="safar_egypt_test"
npx.cmd jest --runInBand
```

The test database must be created using the same schema and seed files.

Tests include:
- Tours API
- Booking API validation
- Payment API validation
- Pricing unit tests
- Concurrent booking and overbooking prevention

## Important Notes

- Mock payments only. No real transactions.
- PostgreSQL transactions protect booking operations.
- Row-level locks help prevent overbooking.
- `.env` and `node_modules` must not be uploaded.
- The application is intended for local demonstration.
- Booking detail access currently has no authentication.

## Demo

1. Start PostgreSQL.
2. Start the Backend.
3. Open `/api/tours`.
4. Select a tour.
5. Create a booking using `POST /api/bookings`.
6. Process mock payment using `POST /api/payments`.
7. View the confirmed booking using `GET /api/bookings/:id`.
8. Run Jest tests.