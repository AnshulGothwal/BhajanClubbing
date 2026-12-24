import { Building2, MapPin, Users } from "lucide-react";
import { getMediaUrl } from "../services/api";

function VenueCard({ venue, events = [], onViewDetails }) {
  const imageUrl = getMediaUrl(venue.imageUrl);

  return (
    <article
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`View details for ${venue.name}`}
      onClick={() => onViewDetails(venue)}
      onKeyDown={(keyEvent) => {
        if (keyEvent.key === "Enter" || keyEvent.key === " ") {
          keyEvent.preventDefault();
          onViewDetails(venue);
        }
      }}
      className="overflow-hidden rounded-2xl border border-orange-100 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
    >
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-orange-100 to-amber-200 sm:h-48 md:h-52 xl:h-56">
        <div className="absolute inset-0 flex items-center justify-center">
          <Building2 size={44} className="text-orange-500/50" aria-hidden="true" />
        </div>
        {imageUrl && (
          <img
            src={imageUrl}
            alt={venue.name}
            loading="lazy"
            onError={(imageEvent) => {
              imageEvent.currentTarget.style.display = "none";
            }}
            className="relative h-full w-full object-cover"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-orange-700">
          {venue.city}
        </span>
      </div>

      <div className="p-4 sm:p-5 xl:p-6">
        <h2 className="break-words text-lg font-bold text-gray-900 sm:text-xl">{venue.name}</h2>
        <p className="mt-3 flex items-start gap-2.5 text-xs leading-5 text-gray-600 sm:gap-3 sm:text-sm sm:leading-6">
          <MapPin size={16} className="mt-0.5 shrink-0 text-orange-600 sm:h-[17px] sm:w-[17px]" aria-hidden="true" />
          <span className="min-w-0 break-words">{venue.address}{venue.city ? `, ${venue.city}` : ""}</span>
        </p>
        <p className="mt-3 flex items-center gap-2.5 text-xs text-gray-600 sm:gap-3 sm:text-sm">
          <Users size={16} className="shrink-0 text-orange-600 sm:h-[17px] sm:w-[17px]" aria-hidden="true" />
          Capacity: {Number(venue.capacity || 500).toLocaleString("en-IN")}
        </p>
        {venue.description && (
          <p className="mt-4 text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">{venue.description}</p>
        )}

        <div className="mt-4 border-t border-gray-100 pt-4 sm:mt-5">
          <h3 className="text-xs font-semibold text-gray-900 sm:text-sm">
            Upcoming events <span className="text-gray-400">({events.length})</span>
          </h3>
          {events.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {events.slice(0, 3).map((event) => (
                <li key={event._id} className="flex items-start justify-between gap-3 text-sm">
                  <span className="min-w-0 flex-1 break-words font-medium text-gray-700">{event.title}</span>
                  <span className="shrink-0 text-xs text-gray-500">
                    {event.date
                      ? new Date(event.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })
                      : "Date TBA"}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-gray-500">No events listed at this venue yet.</p>
          )}
        </div>
      </div>
    </article>
  );
}

export default VenueCard;