
-- =====================================
-- SAFAR EGYPT DATABASE SCHEMA
-- =====================================

-- 1. Tours Table
CREATE TABLE Tours (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    duration_nights INT NOT NULL,
    duration_days INT NOT NULL,
    start_location VARCHAR(100) NOT NULL,
    end_location VARCHAR(100) NOT NULL,
    price_per_person NUMERIC(10, 2) NOT NULL,
    currency_code VARCHAR(3) NOT NULL,
    total_capacity INT NOT NULL,
    available_slots INT NOT NULL,
    description TEXT,

    CHECK (duration_nights > 0),
    CHECK (duration_days > 0),
    CHECK (price_per_person >= 0),
    CHECK (total_capacity >= 0),
    CHECK (available_slots >= 0),
    CHECK (available_slots <= total_capacity)
);


-- 2. Tour_Days Table
CREATE TABLE Tour_Days (
    id SERIAL PRIMARY KEY,
    tour_id INT NOT NULL,
    day_number INT NOT NULL,
    location VARCHAR(100) NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,

    CONSTRAINT fk_tour_days_tour
        FOREIGN KEY (tour_id)
        REFERENCES Tours(id)
        ON DELETE CASCADE,

    CONSTRAINT uq_tour_day
        UNIQUE (tour_id, day_number),

    CHECK (day_number > 0)
);


-- 3. Customers Table
CREATE TABLE Customers (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(30) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

    CHECK (LENGTH(TRIM(full_name)) > 0),
    CHECK (LENGTH(TRIM(email)) > 0),
    CHECK (LENGTH(TRIM(phone)) > 0)
);


-- 4. Bookings Table
CREATE TABLE Bookings (
    id SERIAL PRIMARY KEY,

    customer_id INT NOT NULL,
    tour_id INT NOT NULL,

    number_of_people INT NOT NULL,
    price_per_person NUMERIC(10, 2) NOT NULL,
    total_price NUMERIC(10, 2) NOT NULL,
    currency_code VARCHAR(3) NOT NULL,

    status VARCHAR(20) NOT NULL DEFAULT 'pending',

    booking_date TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_booking_customer
        FOREIGN KEY (customer_id)
        REFERENCES Customers(id),

    CONSTRAINT fk_booking_tour
        FOREIGN KEY (tour_id)
        REFERENCES Tours(id),

    CHECK (number_of_people > 0),
    CHECK (price_per_person >= 0),
    CHECK (total_price >= 0),
    CHECK (total_price = number_of_people * price_per_person),

    CHECK (status IN ('pending', 'confirmed', 'cancelled'))
);


-- 5. Payments Table
CREATE TABLE Payments (
    id SERIAL PRIMARY KEY,

    booking_id INT NOT NULL,

    amount NUMERIC(10, 2) NOT NULL,
    currency_code VARCHAR(3) NOT NULL,

    payment_method VARCHAR(30) NOT NULL DEFAULT 'mock',

    transaction_reference VARCHAR(150) UNIQUE,

    status VARCHAR(20) NOT NULL DEFAULT 'pending',

    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    paid_at TIMESTAMPTZ,

    CONSTRAINT fk_payment_booking
        FOREIGN KEY (booking_id)
        REFERENCES Bookings(id),

    CHECK (amount >= 0),

    CHECK (
        status IN ('pending', 'succeeded', 'failed', 'refunded')
    )
);
