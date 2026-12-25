import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock3, Users } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../context/useAuth";
import { createVenueBooking, getApiErrorMessage } from "../services/api";

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatBookingDate(value) {
  const datePart = String(value || "").slice(0, 10);
  const match = datePart.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return "Date unavailable";

  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function VenueBookingForm({ venue }) {
  const { user } = useAuth();
  const [bookingDate, setBookingDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [attendees, setAttendees] = useState("");
  const [purpose, setPurpose] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [booking, setBooking] = useState(null);
  const capacity = Number(venue.capacity ?? 500);

  async function handleSubmit(submitEvent) {
    submitEvent.preventDefault();
    setError("");

    if (!user) {
      setError("Please log in before confirming a venue booking.");
      return;
    }

    if (!bookingDate || bookingDate < getTodayDate()) {
      setError("Choose today or a future date.");
      return;
    }

    if (!startTime || !endTime || endTime <= startTime) {
      setError("End time must be later than start time.");
      return;
    }

    const attendeeCount = Number(attendees);
    if (!Number.isInteger(attendeeCount) || attendeeCount < 1) {
      setError("Enter a valid number of attendees.");
      return;
    }

    if (attendeeCount > capacity) {
      setError(`Attendees cannot exceed this venue's capacity of ${capacity}.`);
      return;
    }

    if (purpose.length > 500) {
      setError("Purpose must be 500 characters or fewer.");
      return;
    }

    setSubmitting(true);

    try {
      setBooking(await createVenueBooking({
        venueId: venue._id,
        bookingDate,
        startTime,
        endTime,
        attendees: attendeeCount,
        purpose,
      }));
      toast.success("Your venue booking is confirmed.");
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, "Unable to complete this venue booking.");
      setError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  if (booking) {
    return (
      <div className="mt-6">
        <div className="rounded-2xl border border-green-200 bg-green-50 p-5 text-green-800">
          <h3 className="text-lg font-bold">Venue booking confirmed</h3>
          <p className="mt-3 font-semibold">{venue.name}</p>
          <p className="mt-2 text-sm">{formatBookingDate(booking.bookingDate)}</p>
          <p className="mt-1 text-sm">
            {booking.startTime}–{booking.endTime} · {booking.attendees} attendee
            {booking.attendees === 1 ? "" : "s"}
          </p>
          {booking.purpose && (
            <p className="mt-2 text-sm">Purpose: {booking.purpose}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4 sm:mt-6 sm:space-y-5">
      {!user && (
        <p className="rounded-xl bg-orange-50 p-4 text-sm text-gray-700">
          You can prepare the form, but you must{" "}
          <Link to="/login" className="font-semibold text-orange-700 underline">
            log in
          </Link>{" "}
          before confirming.
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="venue-booking-date" className="mb-2 block text-sm font-semibold text-gray-700">
            Booking date
          </label>
          <div className="relative">
            <CalendarDays size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-orange-600" aria-hidden="true" />
            <input
              id="venue-booking-date"
              type="date"
              min={getTodayDate()}
              value={bookingDate}
              onChange={(changeEvent) => setBookingDate(changeEvent.target.value)}
              required
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>
        </div>

        <div>
          <label htmlFor="venue-booking-start" className="mb-2 block text-sm font-semibold text-gray-700">
            Start time
          </label>
          <div className="relative">
            <Clock3 size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-orange-600" aria-hidden="true" />
            <input
              id="venue-booking-start"
              type="time"
              step="60"
              value={startTime}
              onChange={(changeEvent) => setStartTime(changeEvent.target.value)}
              required
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>
        </div>

        <div>
          <label htmlFor="venue-booking-end" className="mb-2 block text-sm font-semibold text-gray-700">
            End time
          </label>
          <div className="relative">
            <Clock3 size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-orange-600" aria-hidden="true" />
            <input
              id="venue-booking-end"
              type="time"
              step="60"
              value={endTime}
              onChange={(changeEvent) => setEndTime(changeEvent.target.value)}
              required
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>
        </div>

        <div>
          <label htmlFor="venue-booking-attendees" className="mb-2 block text-sm font-semibold text-gray-700">
            Number of attendees
          </label>
          <div className="relative">
            <Users size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-orange-600" aria-hidden="true" />
            <input
              id="venue-booking-attendees"
              type="number"
              min="1"
              step="1"
              value={attendees}
              onChange={(changeEvent) => setAttendees(changeEvent.target.value)}
              required
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>
          <p className="mt-1 text-xs text-gray-500">Maximum capacity: {capacity}</p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="venue-booking-purpose" className="mb-2 block text-sm font-semibold text-gray-700">
            Purpose of booking <span className="font-normal text-gray-400">(optional)</span>
          </label>
          <textarea
            id="venue-booking-purpose"
            value={purpose}
            onChange={(changeEvent) => setPurpose(changeEvent.target.value)}
            maxLength={500}
            rows={3}
            placeholder="Tell us what you are planning"
            className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
          />
        </div>
      </div>

      {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={submitting || venue.isAvailable === false}
        className="w-full rounded-xl bg-orange-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Confirming booking..." : "Confirm venue booking"}
      </button>
    </form>
  );
}

export default VenueBookingForm;
