
-- =====================================
-- SAFAR EGYPT - INITIAL SAMPLE DATA
-- =====================================

BEGIN;

-- 1. Insert Tours

INSERT INTO Tours (
    name,
    duration_nights,
    duration_days,
    start_location,
    end_location,
    price_per_person,
    currency_code,
    total_capacity,
    available_slots,
    description
)
VALUES
(
    '3-night Dahabia Cruise',
    3,
    4,
    'Aswan',
    'Luxor',
    480,
    'USD',
    16,
    16,
    'A 3-night Nile cruise from Aswan to Luxor.'
),
(
    '4-night Luxor to Aswan Nile Cruise',
    4,
    5,
    'Luxor',
    'Aswan',
    620,
    'USD',
    20,
    20,
    'Explore the ancient temples and attractions along the Nile from Luxor to Aswan.'
),
(
    '3-day Siwa Oasis Escape',
    2,
    3,
    'Siwa',
    'Siwa',
    290,
    'USD',
    12,
    12,
    'Discover Siwa Oasis, its salt lakes, palm groves and beautiful desert landscapes.'
);


-- 2. Insert Dahabia Cruise Itinerary

INSERT INTO Tour_Days (
    tour_id,
    day_number,
    location,
    title,
    description
)
VALUES
(
    1,
    1,
    'Aswan',
    'Philae Temple & Boarding',
    'Morning pickup from Aswan hotel or airport, boat ride to Philae Island Temple, and afternoon boarding with welcome mint tea on deck.'
),
(
    1,
    2,
    'Kom Ombo',
    'Kom Ombo & Gebel el-Silsila',
    'Sail north past farmland to Kom Ombo Temple, then moor at the ancient sandstone quarries of Gebel el-Silsila for a quiet lantern-lit dinner.'
),
(
    1,
    3,
    'Edfu',
    'Temple of Horus & Nile Islands',
    'Early guided visit to Edfu Temple, followed by an unhurried afternoon sailing toward Esna with a swim stop at a sandy riverbank.'
),
(
    1,
    4,
    'Luxor',
    'Esna Lock & Luxor Drop-off',
    'Breakfast on deck as we cross Esna Lock, arriving in Luxor by 10:30 AM with private transfer to your hotel, train station, or airport.'
);

COMMIT;
