import { useEffect, useState } from "react";
import { ArrowLeft, Building2, MapPin, Ticket, Users, X } from "lucide-react";
import { getMediaUrl } from "../services/api";
import VenueBookingForm from "./VenueBookingForm";

function formatEventDate(value) {
  if (!value) return "Date to be announced";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date to be announced";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function VenueDetailsModal({ venue, events = [], onClose }) {
  const [bookingMode, setBookingMode] = useState(false);

  function closeModal() {
    setBookingMode(false);
    onClose();
  }

  useEffect(() => {
    if (!venue) return undefined;

    function handleKeyDown(keyEvent) {
      if (keyEvent.key === "Escape") {
        setBookingMode(false);
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [venue, onClose]);

  if (!venue) return null;

  const imageUrl = getMediaUrl(venue.imageUrl);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/60 p-4"
      onMouseDown={(mouseEvent) => {
        if (mouseEvent.target === mouseEvent.currentTarget) closeModal();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="venue-details-title"
        className="my-auto w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        <div         className="relative h-40 bg-gradient-to-br from-orange-100 to-amber-200 sm:h-52 md:h-64">
          <div className="absolute inset-0 flex items-center justify-center">
            <Building2 size={48} className="text-orange-500/50" aria-hidden="true" />
          </div>
          {imageUrl && (
            <img
              src={imageUrl}
              alt={venue.name}
              onError={(imageEvent) => {
                imageEvent.currentTarget.style.display = "none";
              }}
              className="relative h-full w-full object-cover"
            />
          )}
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close venue details"
            className="absolute right-4 top-4 rounded-full bg-white/95 p-2 text-gray-700 shadow transition hover:bg-white hover:text-orange-700"
          >
            <X size={20} />
          </button>
        </div>

        <div className="max-h-[calc(100dvh-12rem)] overflow-y-auto p-4 sm:max-h-[60vh] sm:p-6 md:p-8">
          {bookingMode ? (
            <>
              <button
                type="button"
                onClick={() => setBookingMode(false)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-orange-700 transition hover:text-orange-800"
              >
                <ArrowLeft size={17} aria-hidden="true" />
                Back to venue details
              </button>
              <h2 id="venue-details-title" className="mt-4 break-words text-xl font-bold text-gray-900 sm:text-2xl">
                Book {venue.name}
              </h2>
              <VenueBookingForm venue={venue} />
            </>
          ) : (
            <>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                    Venue details
                  </p>
                  <h2 id="venue-details-title" className="mt-2 break-words text-xl font-bold text-gray-900 sm:text-2xl md:text-3xl">
                    {venue.name}
                  </h2>
                </div>
                <span
                  className={`w-fit rounded-full px-3 py-1.5 text-sm font-semibold ${
                    venue.isAvailable === true
                      ? "bg-green-50 text-green-700"
                      : venue.isAvailable === false
                        ? "bg-red-50 text-red-700"
                        : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {venue.isAvailable === true
                    ? "Available"
                    : venue.isAvailable === false
                      ? "Unavailable"
                      : "Status unavailable"}
                </span>
              </div>

              <div className="mt-5 grid gap-3 rounded-2xl bg-orange-50 p-4 text-sm text-gray-700 sm:mt-6 sm:grid-cols-2 sm:gap-4 sm:p-5">
                <p className="flex min-w-0 items-start gap-2.5 sm:col-span-2 sm:gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-orange-600" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-gray-900">Address</span>
                    <span className="break-words">{venue.address || "Address unavailable"}</span>
                  </span>
                </p>
                <p>
                  <span className="block font-semibold text-gray-900">City</span>
                  {venue.city || "City unavailable"}
                </p>
                <p className="flex items-center gap-2">
                  <Users size={17} className="shrink-0 text-orange-600" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-gray-900">Capacity</span>
                    {Number(venue.capacity ?? 500).toLocaleString("en-IN")} people
                  </span>
                </p>
              </div>

              <section className="mt-5 sm:mt-6">
                <h3 className="text-base font-bold text-gray-900 sm:text-lg">About this venue</h3>
                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                  {venue.description || "No description is available for this venue."}
                </p>
              </section>

              <section className="mt-6 border-t border-gray-100 pt-5 sm:mt-7 sm:pt-6">
                <h3 className="text-base font-bold text-gray-900 sm:text-lg">
                  Events at this venue <span className="text-gray-400">({events.length})</span>
                </h3>
                {events.length > 0 ? (
                  <ul className="mt-3 divide-y divide-gray-100">
                    {events.map((event) => (
                      <li
                        key={event._id}
                        className="flex flex-col gap-1 py-3 text-sm sm:flex-row sm:items-center sm:justify-between"
                      >
                        <span className="font-semibold text-gray-800">{event.title}</span>
                        <span className="text-gray-500">{formatEventDate(event.date)}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-gray-500">No events are listed at this venue.</p>
                )}
              </section>

              <button
                type="button"
                onClick={() => setBookingMode(true)}
                disabled={venue.isAvailable === false}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60 sm:mt-7 sm:px-5 sm:py-3.5"
              >
                <Ticket size={18} aria-hidden="true" />
                Book This Venue
              </button>
              {venue.isAvailable === false && (
                <p className="mt-2 text-center text-sm text-red-600">
                  This venue is currently unavailable for bookings.
                </p>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default VenueDetailsModal;
