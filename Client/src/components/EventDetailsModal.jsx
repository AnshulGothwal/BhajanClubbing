import { useEffect } from "react";
import { CalendarDays, MapPin, X } from "lucide-react";

function EventDetailsModal({ event, onClose, onBook }) {
  useEffect(() => {
    if (!event) return undefined;

    function handleKeyDown(keyEvent) {
      if (keyEvent.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  const date = event.date
    ? new Date(event.date).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date to be announced";

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/60 p-4"
      onMouseDown={(mouseEvent) => {
        if (mouseEvent.target === mouseEvent.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-details-title"
        className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-orange-100 p-4 sm:gap-4 sm:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Event details
            </p>
            <h2 id="event-details-title" className="mt-2 break-words text-lg font-bold text-gray-900 sm:text-2xl">
              {event.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="rounded-full p-2 text-gray-500 transition hover:bg-orange-50 hover:text-orange-700"
          >
            <X size={20} />
          </button>
        </div>

        <div className="max-h-[calc(100dvh-17rem)] overflow-y-auto p-4 sm:max-h-[65vh] sm:p-6">
          <p className="whitespace-pre-line text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
            {event.description || "Join us for a devotional gathering."}
          </p>
          <div className="mt-5 grid gap-3 rounded-2xl bg-orange-50 p-4 text-sm text-gray-700 sm:grid-cols-2">
            <p className="flex items-center gap-2">
              <CalendarDays size={17} className="text-orange-600" aria-hidden="true" />
              {date}
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={17} className="text-orange-600" aria-hidden="true" />
              {event.venue?.name || event.venue?.city || "Venue to be announced"}
            </p>
            <p className="font-semibold text-orange-700">
              Ticket price: ₹{Number(event.ticketPrice).toLocaleString("en-IN")}
            </p>
            {event.venue?.address && (
              <p className="sm:col-span-2">{event.venue.address}</p>
            )}
          </div>

          {Array.isArray(event.schedule) && event.schedule.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold text-gray-900">Schedule</h3>
              <ul className="mt-3 divide-y divide-gray-100">
                {event.schedule.map((item, index) => (
                  <li
                    key={`${item.activity}-${item.startTime}-${index}`}
                    className="flex flex-col gap-1 py-3 text-sm sm:flex-row sm:justify-between"
                  >
                    <span className="font-medium text-gray-800">{item.activity}</span>
                    <span className="text-gray-500">{item.startTime} – {item.endTime}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-gray-100 p-4 sm:flex-row sm:justify-end sm:gap-3 sm:p-5">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 sm:w-auto sm:px-5 sm:py-3"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onBook(event)}
            className="w-full rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 sm:w-auto sm:px-5 sm:py-3"
          >
            Book tickets
          </button>
        </div>
      </section>
    </div>
  );
}

export default EventDetailsModal;
