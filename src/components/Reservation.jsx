import { useEffect, useState } from "react";

const TIME_SLOTS = ["08:00 AM", "10:00 AM", "01:00 PM", "05:00 PM", "08:00 PM", "10:00 PM"];

function Reservation() {
  const today = new Date().toISOString().split("T")[0];
  const [status, setStatus] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [alternatives, setAlternatives] = useState([]);
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedTime, setSelectedTime] = useState("");
  const [availability, setAvailability] = useState([]);
  const [busy, setBusy] = useState(false);

  const [lookupPhone, setLookupPhone] = useState("");
  const [myBookings, setMyBookings] = useState([]);
  const [lookupRan, setLookupRan] = useState(false);

  const fetchAvailability = async (date) => {
    if (!date) return;
    try {
      const response = await fetch(`/api/reservations/availability?date=${encodeURIComponent(date)}`);
      if (!response.ok) return;
      const data = await response.json();
      setAvailability(data.slots || []);
    } catch {
      setAvailability([]);
    }
  };

  useEffect(() => {
    fetchAvailability(selectedDate);
  }, [selectedDate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const body = {
      name: formData.get("name")?.toString().trim() || "Guest",
      phone: formData.get("phone")?.toString().trim() || "",
      people: formData.get("people")?.toString().trim() || "",
      date: selectedDate,
      time: selectedTime,
      occasion: formData.get("occasion")?.toString().trim() || "",
      message: formData.get("message")?.toString().trim() || "",
    };

    setBusy(true);
    setStatus("");
    setConfirmedBooking(null);
    setAlternatives([]);

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const result = await response.json();

      if (!response.ok) {
        setAlternatives(result.alternatives || []);
        throw new Error(result.error || "Reservation failed.");
      }

      setConfirmedBooking(result.reservation);
      setStatus(
        `Thank you, ${result.reservation.name}. Your table for ${result.reservation.people} on ${result.reservation.date} at ${result.reservation.time} is confirmed.`
      );
      event.target.reset();
      setSelectedTime("");
      fetchAvailability(selectedDate);
    } catch (error) {
      setStatus(error.message || "Unable to submit reservation.");
    } finally {
      setBusy(false);
    }
  };

  const handleLookupBookings = async (event) => {
    event.preventDefault();
    if (!lookupPhone.trim()) return;
    try {
      const response = await fetch(`/api/reservations?phone=${encodeURIComponent(lookupPhone.trim())}`);
      if (!response.ok) return;
      const data = await response.json();
      setMyBookings(data);
      setLookupRan(true);
    } catch {
      setMyBookings([]);
      setLookupRan(true);
    }
  };

  const handleCancelBooking = async (id) => {
    try {
      const response = await fetch(`/api/reservations/${id}`, { method: "DELETE" });
      if (!response.ok) return;
      setMyBookings((prev) => prev.filter((item) => item.id !== id));
      fetchAvailability(selectedDate);
    } catch {
      // ignore network error
    }
  };

  return (
    <section className="reservation" id="reservation">
      <form className="reservation-form" onSubmit={handleSubmit}>
        <p className="eyebrow">Reservation</p>
        <h2>Online Reservation</h2>
        <p>
          Booking request <a href="tel:+918580609705">+91 85806 09705</a> or reserve your table online.
        </p>

        <div className="form-grid">
          <input type="text" name="name" placeholder="Your name" required />
          <input type="tel" name="phone" placeholder="Phone number" required />
          <select name="people" required>
            <option value="">Guests</option>
            <option>1 Person</option>
            <option>2 People</option>
            <option>3 People</option>
            <option>4 People</option>
            <option>5+ People</option>
          </select>
          <input
            type="date"
            name="date"
            min={today}
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
            required
          />
          <select
            name="time"
            required
            value={selectedTime}
            onChange={(event) => setSelectedTime(event.target.value)}
          >
            <option value="">Time</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          <input type="text" name="occasion" placeholder="Occasion (Birthday, Dinner...)" />
        </div>

        {availability.length > 0 && (
          <div className="slot-availability" aria-label="Live table availability">
            <p className="slot-availability__label">Live availability for {selectedDate}:</p>
            <div className="slot-chips">
              {availability.map((slot) => (
                <button
                  key={slot.time}
                  type="button"
                  disabled={!slot.available}
                  className={`slot-chip ${selectedTime === slot.time ? "is-selected" : ""}`}
                  onClick={() => setSelectedTime(slot.time)}
                >
                  <span>{slot.time}</span>
                  <small>{slot.available ? `${slot.remaining} left` : "Full"}</small>
                </button>
              ))}
            </div>
          </div>
        )}

        <textarea name="message" placeholder="Special requests or seating preference"></textarea>

        {alternatives.length > 0 && (
          <div className="alternate-times" aria-label="Available alternate reservation times">
            <p>Available alternate times:</p>
            {alternatives.map((time) => (
              <button className="btn secondary" type="button" key={time} onClick={() => setSelectedTime(time)}>
                {time}
              </button>
            ))}
          </div>
        )}

        <button className="btn primary" type="submit" disabled={busy}>
          {busy ? "Booking..." : "Book a Table"}
        </button>

        {confirmedBooking && (
          <div className="booking-confirmation">
            <strong>Booking Confirmed ({confirmedBooking.bookingCode})</strong>
            <span>
              {confirmedBooking.name} &bull; {confirmedBooking.people} &bull; {confirmedBooking.date} at{" "}
              {confirmedBooking.time}
            </span>
          </div>
        )}

        {status && !confirmedBooking && (
          <p className="form-status" role="status" aria-live="polite">
            {status}
          </p>
        )}

        <div className="manage-bookings">
          <p className="slot-availability__label">Already booked? Check or cancel by phone:</p>
          <div className="manage-bookings__bar">
            <input
              type="tel"
              placeholder="Enter phone number"
              value={lookupPhone}
              onChange={(event) => setLookupPhone(event.target.value)}
            />
            <button className="btn secondary" type="button" onClick={handleLookupBookings}>
              Find Bookings
            </button>
          </div>
          {lookupRan && myBookings.length === 0 && (
            <p className="manage-bookings__empty">No reservations found for that phone number.</p>
          )}
          {myBookings.length > 0 && (
            <ul className="manage-bookings__list">
              {myBookings.map((booking) => (
                <li key={booking.id}>
                  <div>
                    <strong>{booking.bookingCode || `#${booking.id}`}</strong> &mdash; {booking.date} at{" "}
                    {booking.time} ({booking.people})
                  </div>
                  <button
                    type="button"
                    className="cancel-booking-btn"
                    onClick={() => handleCancelBooking(booking.id)}
                  >
                    Cancel
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </form>

      <aside className="contact-panel">
        <h2>Contact Us</h2>
        <p className="contact-label">Location</p>
        <address>Chitkara University, Baddi, Himachal Pradesh</address>
        <p className="contact-label">Lunch Time</p>
        <p>Monday to Sunday<br />11:00 AM - 2:30 PM</p>
        <p className="contact-label">Dinner Time</p>
        <p>Monday to Sunday<br />5:00 PM - 10:00 PM</p>
        <a className="btn secondary" href="mailto:urbanflavors123@gmail.com">
          Email Us
        </a>
      </aside>
    </section>
  );
}

export default Reservation;
