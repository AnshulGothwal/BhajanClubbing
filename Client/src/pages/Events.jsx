import { useEffect, useState } from "react";
import { CalendarDays, RefreshCw } from "lucide-react";
import EventCard from "../components/EventCard";
import EventDetailsModal from "../components/EventDetailsModal";
import BookingModel from "../components/BookingModel";
import { getApiErrorMessage, getEvents } from "../services/api";

function Events() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingEvent, setBookingEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let active = true;

    async function fetchEvents() {
      try {
        const eventData = await getEvents();
        if (active) setEvents(eventData);
      } catch (requestError) {
        if (active) setError(getApiErrorMessage(requestError, "Unable to load events."));
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchEvents();
    return () => {
      active = false;
    };
  }, [reloadCount]);

  function retryEvents() {
    setError("");
    setLoading(true);
    setReloadCount((currentCount) => currentCount + 1);
  }

  function handleBook(event) {
    setSelectedEvent(null);
    setBookingEvent(event);
  }

  return (
    <div className="min-h-[65vh] bg-[#fffaf4]">
      <section className="bg-[#29170f] px-4 py-12 text-white sm:px-6 sm:py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-300">
            <CalendarDays size={16} aria-hidden="true" />
            Gather in devotion
          </p>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">Upcoming Events</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-gray-300 sm:text-base sm:leading-7">
            Find devotional music, spiritual gatherings and celebrations near you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 md:py-16">
        {loading && (
          <div role="status" className="py-20 text-center text-gray-500">
            Loading events...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-white px-4 py-10 text-center sm:px-6 sm:py-12">
            <p role="alert" className="text-red-600">{error}</p>
            <button
              type="button"
              onClick={retryEvents}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              <RefreshCw size={16} aria-hidden="true" />
              Try again
            </button>
          </div>
        )}

        {!loading && !error && events.length === 0 && (
          <div className="rounded-2xl bg-white px-4 py-12 text-center sm:px-6 sm:py-16">
            <CalendarDays size={36} className="mx-auto text-orange-500" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-gray-900">No events available</h2>
            <p className="mt-2 text-gray-500">Please check back soon for upcoming gatherings.</p>
          </div>
        )}

        {!loading && !error && events.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 xl:gap-7">
            {events.map((event) => (
              <EventCard
                key={event._id}
                event={event}
                onViewDetails={setSelectedEvent}
                onBook={handleBook}
              />
            ))}
          </div>
        )}
      </section>

      <EventDetailsModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onBook={handleBook}
      />
      {bookingEvent && (
        <BookingModel
          event={bookingEvent}
          onClose={() => setBookingEvent(null)}
        />
      )}
    </div>
  );
}

export default Events;