import { CalendarDays, MapPin, Music2, Ticket } from "lucide-react";
import { getMediaUrl } from "../services/api";

function formatEventDate(date) {
  if (!date) return "Date to be announced";

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "Date to be announced";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function EventCard({ event, onViewDetails, onBook }) {
  const imageUrl = getMediaUrl(event.imageUrl);
  const venueName = event.venue?.name || event.venue?.city || "Venue to be announced";

  return (
    <article className="group overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-orange-100 to-amber-200 sm:h-48 md:h-52 xl:h-56">
        <div className="absolute inset-0 flex items-center justify-center">
          <Music2 size={40} className="text-orange-500/50 sm:h-11 sm:w-11" aria-hidden="true" />
        </div>
        {imageUrl && (
          <img
            src={imageUrl}
            alt={event.title}
            loading="lazy"
            onError={(imageEvent) => {
              imageEvent.currentTarget.style.display = "none";
            }}
            className="relative h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-orange-700 sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-xs">
          Devotional event
        </span>
      </div>

      <div className="p-4 sm:p-5 xl:p-6">
        <h2 className="line-clamp-2 min-h-12 break-words text-lg font-bold text-gray-900 transition group-hover:text-orange-600 sm:text-xl">
          {event.title}
        </h2>
        <p className="mt-1.5 line-clamp-2 min-h-10 text-xs leading-5 text-gray-500 sm:mt-2 sm:min-h-12 sm:text-sm sm:leading-6">
          {event.description || "Join us for a devotional gathering."}
        </p>

        <div className="mt-4 space-y-2.5 text-xs text-gray-600 sm:mt-5 sm:space-y-3 sm:text-sm">
          <p className="flex min-w-0 items-center gap-2.5">
            <CalendarDays size={16} className="shrink-0 text-orange-600 sm:h-[17px] sm:w-[17px]" aria-hidden="true" />
            <span className="min-w-0">{formatEventDate(event.date)}</span>
          </p>
          <p className="flex min-w-0 items-center gap-2.5">
            <MapPin size={16} className="shrink-0 text-orange-600 sm:h-[17px] sm:w-[17px]" aria-hidden="true" />
            <span className="min-w-0 truncate">{venueName}</span>
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4 md:mt-6 md:flex-row md:items-end md:justify-between md:pt-5">
          <div className="flex items-center justify-between gap-2 md:block">
            <p className="text-[11px] text-gray-400 sm:text-xs">Tickets from</p>
            <p className="text-lg font-bold text-orange-600 sm:text-xl">
              {Number.isFinite(Number(event.ticketPrice))
                ? `₹${Number(event.ticketPrice).toLocaleString("en-IN")}`
                : "Price unavailable"}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 md:flex md:shrink-0">
            <button
              type="button"
              onClick={() => onViewDetails(event)}
              className="whitespace-nowrap rounded-lg border border-orange-200 px-2.5 py-2 text-xs font-semibold text-orange-700 transition hover:bg-orange-50 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-xs xl:px-4 xl:text-sm"
            >
              Details
            </button>
            <button
              type="button"
              onClick={() => onBook(event)}
              className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-orange-600 px-2.5 py-2 text-xs font-semibold text-white transition hover:bg-orange-700 sm:rounded-xl sm:gap-1.5 sm:px-3 sm:py-2.5 sm:text-xs xl:gap-2 xl:px-4 xl:text-sm"
            >
              <Ticket size={14} className="shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              Book Tickets
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default EventCard;