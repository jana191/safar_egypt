// Safar Egypt - API client (matches API_CONTRACT.md)
// Load before your page script: <script src="api.js"></script>
const SafarApi = (() => {
  const BASE_URL = ""  // same origin: Express serves the pages;

  async function request(path, body) {
    const options = body
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      : {};

    let response;
    try {
      response = await fetch(BASE_URL + path, options);
    } catch {
      // Server down or blocked by CORS
      throw new Error("Cannot reach the server. Please try again.");
    }

    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const error = new Error(data?.message || `Request failed (${response.status})`);
      error.status = response.status;
      throw error;
    }
    if (data === null) throw new Error("Invalid server response.");
    return data;
  }

  return {
    getTours: () => request("/api/tours"),
    getTour: (id) => request(`/api/tours/${encodeURIComponent(id)}`),
    getBooking: (id) => request(`/api/bookings/${encodeURIComponent(id)}`),

    // booking = { tour_id, full_name, email, phone, number_of_people }
    createBooking: (booking) =>
      request("/api/bookings", {
        ...booking,
        tour_id: Number(booking.tour_id),
        number_of_people: Number(booking.number_of_people),
      }),

    // result: "success" or "failure" (mock). A failed payment also returns 200,
    // so always check booking_status === "confirmed".
    pay: (bookingId, result) =>
      request("/api/payments", { booking_id: bookingId, result }),
  };
})();
