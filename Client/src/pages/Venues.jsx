import { useEffect, useState } from "react";
import { Building2, RefreshCw } from "lucide-react";
import VenueCard from "../components/VenueCard";
import VenueDetailsModal from "../components/VenueDetailsModal";
import { getApiErrorMessage, getEvents, getVenues } from "../services/api";

function Venues() {
  const [venues, setVenues] = useState([]);
  const [events, setEvents] = useState([]);
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let active = true;

    async function fetchVenues() {
      try {
        const [venueData, eventData] = await Promise.all([getVenues(), getEvents()]);
        if (active) {
          setVenues(venueData);
          setEvents(eventData);
        }
      } catch (requestError) {
        if (active) setError(getApiErrorMessage(requestError, "Unable to load venues."));
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchVenues();
    return () => {
      active = false;
    };
  }, [reloadCount]);

  function retryVenues() {
    setError("");
    setLoading(true);
    setReloadCount((currentCount) => currentCount + 1);
  }

  function eventsAtVenue(venue) {
    return events.filter((event) => {
      const eventVenueId = event.venue?._id || event.venue;
      return String(eventVenueId) === String(venue._id);
    });
  }

  return (
    <div className="min-h-[65vh] bg-[#fffaf4]">
      <section className="bg-[#29170f] px-4 py-12 text-white sm:px-6 sm:py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-300">
            <Building2 size={16} aria-hidden="true" />
            Places for peaceful gatherings
          </p>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">Our Venues</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-gray-300 sm:text-base sm:leading-7">
            Explore welcoming spaces for devotional celebrations and community events.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 md:py-16">
        {loading && (
          <div role="status" className="py-20 text-center text-gray-500">
            Loading venues...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-white px-6 py-12 text-center">
            <p role="alert" className="text-red-600">{error}</p>
            <button
              type="button"
              onClick={retryVenues}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              <RefreshCw size={16} aria-hidden="true" />
              Try again
            </button>
          </div>
        )}

        {!loading && !error && venues.length === 0 && (
          <div className="rounded-2xl bg-white px-6 py-16 text-center">
            <Building2 size={36} className="mx-auto text-orange-500" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-gray-900">No venues available</h2>
            <p className="mt-2 text-gray-500">Please check back soon for venue information.</p>
          </div>
        )}

        {!loading && !error && venues.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">
            {venues.map((venue) => (
              <VenueCard
                key={venue._id}
                venue={venue}
                events={eventsAtVenue(venue)}
                onViewDetails={setSelectedVenue}
              />
            ))}
          </div>
        )}
      </section>
      <VenueDetailsModal
        venue={selectedVenue}
        events={selectedVenue ? eventsAtVenue(selectedVenue) : []}
        onClose={() => setSelectedVenue(null)}
      />
    </div>
  );
}

export default Venues;