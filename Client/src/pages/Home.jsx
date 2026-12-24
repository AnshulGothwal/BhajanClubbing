import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Music2,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  getApiErrorMessage,
  getEvents,
  getMediaUrl,
} from "../services/api";

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setEvents(await getEvents());
      } catch (err) {
        setError(getApiErrorMessage(err, "Unable to load events. Please try again later."));
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="bg-[#fffaf4]">

      {/* HERO SECTION */}
      <section className="relative isolate min-h-[390px] overflow-hidden bg-[#29170f] sm:min-h-[430px] md:min-h-[480px]">
        <video
          src="/herosection.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-[1.04] object-cover brightness-[0.7] blur-[1px]"
        />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(249,115,22,0.12),transparent_45%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#160d09]/90 via-[#21120c]/65 to-[#29170f]/30" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#29170f]/35 to-transparent" />

        {/* Hero Content */}
        <div className="relative mx-auto flex min-h-[390px] max-w-7xl items-center px-4 py-10 sm:min-h-[430px] sm:px-6 sm:py-12 md:min-h-[480px]">

          <div className="max-w-2xl text-white">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200/20 bg-black/20 px-4 py-2 text-orange-300 backdrop-blur-sm">
              <Sparkles size={17} />
              <span className="uppercase tracking-[3px] text-xs font-semibold">
                Welcome to Bhajan Club
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-7xl">
              Experience The
              <span className="mt-1 block text-orange-400">
                Divine Journey
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-gray-200 sm:text-base">
              Discover soulful bhajans, spiritual gatherings and
              unforgettable devotional experiences.
            </p>

            <Link
              to="/events"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-orange-600 px-6 py-3.5 text-sm font-semibold shadow-lg shadow-orange-950/25 transition duration-200 hover:-translate-y-0.5 hover:bg-orange-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300 sm:px-7 sm:text-base"
            >
              Explore Events
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>
      </section>


      {/* INTRO SECTION */}
      <section className="mx-auto max-w-7xl px-4 pb-4 pt-8 sm:px-6 sm:pb-5 sm:pt-10">

        <div className="text-center max-w-2xl mx-auto">

          <p className="text-xs font-bold uppercase tracking-[3px] text-orange-600">
            Spirituality & Celebration
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Discover Divine Experiences
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-500">
            Be a part of beautiful devotional celebrations.
            Find events, explore venues and create memorable moments.
          </p>

        </div>
      </section>


      {/* EVENTS SECTION */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-6 sm:pb-14 sm:pt-6">

        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-9">

          <div>
            <p className="text-orange-600 uppercase tracking-[3px] text-xs font-bold">
              Explore & Participate
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              Upcoming Events
            </h2>

            <p className="text-gray-500 mt-2">
              Find your next spiritual experience.
            </p>
          </div>

          <Link
            to="/events"
            className="flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition-all"
          >
            View All Events
            <ArrowRight size={18} />
          </Link>

        </div>


        {/* Loading */}
        {loading && (
          <div className="text-center py-20 text-gray-500">
            Loading events...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center py-16 text-red-500">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && events.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl">
            <Music2 size={35} className="mx-auto text-orange-500 mb-3" />
            <p className="text-gray-600 font-medium">
              No events available right now.
            </p>
          </div>
        )}


        {/* Event Cards */}
        {!loading && !error && events.length > 0 && (

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">

            {events.slice(0, 3).map((event) => (

              <article
                key={event._id}
                className="group overflow-hidden rounded-3xl border border-orange-100/80 bg-white shadow-[0_8px_30px_rgba(80,45,20,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(80,45,20,0.12)]"
              >

                {/* Event Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-orange-100 to-amber-200 sm:h-52 md:h-56">

                  <div className="absolute inset-0 flex items-center justify-center">
                    <Music2 size={40} className="text-orange-400/60 sm:h-11 sm:w-11" />
                  </div>

                  {event.imageUrl && (
                    <img
                      src={getMediaUrl(event.imageUrl)}
                      alt={event.title}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="relative h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}

                  <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-orange-700 sm:left-4 sm:top-4 sm:px-4 sm:py-2 sm:text-xs">
                    DEVOTIONAL EVENT
                  </span>

                </div>


                {/* Event Details */}
                <div className="p-5 sm:p-6">

                  <h3 className="break-words text-lg font-bold text-gray-900 transition group-hover:text-orange-600 sm:text-xl">
                    {event.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-500 sm:mt-3 sm:text-sm sm:leading-6">
                    {event.description}
                  </p>


                  <div className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">

                    <div className="flex min-w-0 items-center gap-2.5 text-xs text-gray-500 sm:gap-3 sm:text-sm">
                      <CalendarDays size={16} className="shrink-0 text-orange-600 sm:h-[17px] sm:w-[17px]" />

                      <span className="min-w-0">{event.date
                        ? new Date(event.date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })
                        : "Date unavailable"}</span>
                    </div>

                    <div className="flex min-w-0 items-center gap-2.5 text-xs text-gray-500 sm:gap-3 sm:text-sm">
                      <MapPin size={16} className="shrink-0 text-orange-600 sm:h-[17px] sm:w-[17px]" />

                      <span className="min-w-0 truncate">{event.venue?.city || "Location available"}</span>
                    </div>

                  </div>


                  {/* Price and Button */}
                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-gray-100 pt-5">

                    <div>
                      <p className="text-xs text-gray-400">
                        Ticket Price
                      </p>

                      <p className="text-lg font-bold text-orange-600 sm:text-xl">
                        ₹{event.ticketPrice}
                      </p>
                    </div>

                    <Link
                      to="/events"
                      className="whitespace-nowrap rounded-xl bg-orange-50 px-3 py-2.5 text-xs font-semibold text-orange-700 transition hover:bg-orange-600 hover:text-white sm:px-5 sm:py-3 sm:text-sm"
                    >
                      Explore Event
                    </Link>

                  </div>

                </div>

              </article>

            ))}

          </div>
        )}

      </section>


      {/* BOTTOM CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">

        <div className="relative overflow-hidden rounded-3xl bg-[#29170f] px-5 py-12 text-center text-white shadow-xl shadow-orange-950/10 sm:px-8 sm:py-14 md:px-14 md:py-16">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

          <p className="relative text-xs font-bold uppercase tracking-[3px] text-orange-400">
            Be Part of Something Divine
          </p>

          <h2 className="relative mt-4 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            Your Spiritual Experience Awaits
          </h2>

          <p className="relative mx-auto mt-4 max-w-xl leading-7 text-gray-300">
            Explore upcoming devotional events and reserve your place
            for a memorable experience.
          </p>

          <Link
            to="/events"
            className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 text-sm font-semibold transition hover:bg-orange-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300 sm:px-7 sm:text-base"
          >
            Browse Events
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;