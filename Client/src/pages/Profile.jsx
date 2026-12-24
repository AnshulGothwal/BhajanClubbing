import { useEffect, useState } from "react";
import { CalendarDays, ClipboardList, RefreshCw, Ticket, UserRound } from "lucide-react";
import { useAuth } from "../context/useAuth";
import {
  getApiErrorMessage,
  getMyBookings,
  getMyOrders,
  getMyVenueBookings,
} from "../services/api";

function formatDate(value) {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatBookingDate(value) {
  const datePart = String(value || "").slice(0, 10);
  const match = datePart.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return "Date unavailable";

  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    .toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
}

function Profile() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [venueBookings, setVenueBookings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [bookingsError, setBookingsError] = useState("");
  const [venueBookingsError, setVenueBookingsError] = useState("");
  const [ordersError, setOrdersError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let active = true;

    async function fetchProfileData() {
      const [bookingsResult, venueBookingsResult, ordersResult] = await Promise.allSettled([
        getMyBookings(),
        getMyVenueBookings(),
        getMyOrders(),
      ]);

      if (active && bookingsResult.status === "fulfilled") {
        setBookings(bookingsResult.value);
      } else if (active && bookingsResult.status === "rejected") {
        setBookingsError(getApiErrorMessage(bookingsResult.reason, "Unable to load your bookings."));
      }

      if (active && venueBookingsResult.status === "fulfilled") {
        setVenueBookings(venueBookingsResult.value);
      } else if (active && venueBookingsResult.status === "rejected") {
        setVenueBookingsError(
          getApiErrorMessage(venueBookingsResult.reason, "Unable to load your venue bookings."),
        );
      }

      if (active && ordersResult.status === "fulfilled") {
        setOrders(ordersResult.value);
      } else if (active && ordersResult.status === "rejected") {
        setOrdersError(getApiErrorMessage(ordersResult.reason, "Unable to load your food orders."));
      }

      if (active) setLoading(false);
    }

    fetchProfileData();
    return () => {
      active = false;
    };
  }, [reloadCount]);

  function retryProfileData() {
    setBookingsError("");
    setVenueBookingsError("");
    setOrdersError("");
    setLoading(true);
    setReloadCount((currentCount) => currentCount + 1);
  }

  return (
    <div className="min-h-[65vh] bg-[#fffaf4]">
      <section className="bg-[#29170f] px-4 py-10 text-white sm:px-6 sm:py-12 md:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-300">
              <UserRound size={16} aria-hidden="true" />
              Your Bhajan Club account
            </p>
            <h1 className="mt-4 text-3xl font-bold sm:text-4xl">My Profile</h1>
            <p className="mt-3 text-gray-200">{user?.name}</p>
            <p className="mt-1 text-sm text-gray-400">{user?.email}</p>
          </div>
          <div className="rounded-2xl border border-orange-400/30 bg-white/10 px-5 py-4 sm:px-6">
            <p className="text-sm text-orange-200">Token balance</p>
            <p className="mt-1 text-3xl font-bold">{user?.tokens ?? 0}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:space-y-12 sm:px-6 sm:py-12 md:py-16">
        {loading && <div role="status" className="py-8 text-center text-gray-500">Loading your account...</div>}

        <section>
          <div className="mb-5 flex items-center gap-3">
            <Ticket size={21} className="text-orange-600" aria-hidden="true" />
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">My Bookings</h2>
          </div>
          {!loading && bookingsError && (
            <div className="rounded-xl bg-white p-5 text-sm text-red-700">
              <p role="alert">{bookingsError}</p>
              <button type="button" onClick={retryProfileData} className="mt-3 font-semibold text-orange-700">
                Try again
              </button>
            </div>
          )}
          {!loading && !bookingsError && bookings.length === 0 && (
            <p className="rounded-2xl bg-white p-6 text-gray-500">You have no bookings yet.</p>
          )}
          {!loading && !bookingsError && bookings.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              {bookings.map((booking) => (
                <article key={booking._id} className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="min-w-0 break-words text-base font-bold text-gray-900 sm:text-lg">
                      {booking.event?.title || "Event"}
                    </h3>
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold capitalize text-green-700">
                      {booking.bookingStatus}
                    </span>
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                    <CalendarDays size={16} className="text-orange-600" aria-hidden="true" />
                    {formatDate(booking.event?.date)}
                  </p>
                  <p className="mt-2 text-sm text-gray-600">
                    {booking.venue?.name || "Venue"} · {booking.quantity} ticket{booking.quantity === 1 ? "" : "s"}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-gray-100 pt-4 text-sm">
                    <span className="min-w-0 break-all text-gray-500">{booking.bookingId}</span>
                    <span className="font-bold text-orange-700">
                      ₹{Number(booking.totalAmount).toLocaleString("en-IN")}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-8">
            <h3 className="mb-4 text-lg font-bold text-gray-900">Venue Bookings</h3>
            {!loading && venueBookingsError && (
              <div className="rounded-xl bg-white p-5 text-sm text-red-700">
                <p role="alert">{venueBookingsError}</p>
                <button type="button" onClick={retryProfileData} className="mt-3 font-semibold text-orange-700">
                  Try again
                </button>
              </div>
            )}
            {!loading && !venueBookingsError && venueBookings.length === 0 && (
              <p className="rounded-2xl bg-white p-6 text-gray-500">You have no venue bookings yet.</p>
            )}
            {!loading && !venueBookingsError && venueBookings.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2">
                {venueBookings.map((booking) => (
                  <article key={booking._id} className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h4 className="min-w-0 break-words text-base font-bold text-gray-900 sm:text-lg">
                        {booking.venue?.name || "Venue"}
                      </h4>
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold capitalize text-green-700">
                        {booking.bookingStatus}
                      </span>
                    </div>
                    <p className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                      <CalendarDays size={16} className="text-orange-600" aria-hidden="true" />
                      {formatBookingDate(booking.bookingDate)}
                    </p>
                    <p className="mt-2 text-sm text-gray-600">
                      {booking.startTime}–{booking.endTime} · {booking.attendees} attendee
                      {booking.attendees === 1 ? "" : "s"}
                    </p>
                    {booking.purpose && (
                      <p className="mt-2 text-sm text-gray-500">Purpose: {booking.purpose}</p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section>
          <div className="mb-5 flex items-center gap-3">
            <ClipboardList size={21} className="text-orange-600" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-gray-900">My Food Orders</h2>
          </div>
          {!loading && ordersError && (
            <div className="rounded-xl bg-white p-5 text-sm text-red-700">
              <p role="alert">{ordersError}</p>
              <button type="button" onClick={retryProfileData} className="mt-3 font-semibold text-orange-700">
                Try again
              </button>
            </div>
          )}
          {!loading && !ordersError && orders.length === 0 && (
            <p className="rounded-2xl bg-white p-6 text-gray-500">You have no food orders yet.</p>
          )}
          {!loading && !ordersError && orders.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              {orders.map((order) => (
                <article key={order._id} className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-bold text-gray-900">Order {order._id.slice(-6)}</h3>
                    <span className="text-sm text-gray-500">{formatDate(order.createdAt)}</span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-gray-600">
                    {order.items.map((item, index) => (
                      <li key={`${item.food?._id || "food"}-${index}`} className="flex justify-between gap-3">
                        <span className="min-w-0 break-words">{item.food?.name || "Food item"} × {item.quantity}</span>
                        <span className="shrink-0">{item.price * item.quantity} tokens</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-gray-100 pt-4 text-sm">
                    <span className="capitalize text-gray-500">{order.orderStatus}</span>
                    <span className="font-bold text-orange-700">{order.totalTokens} tokens</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {!loading && bookingsError && venueBookingsError && ordersError && (
          <button
            type="button"
            onClick={retryProfileData}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white"
          >
            <RefreshCw size={16} aria-hidden="true" />
            Reload profile
          </button>
        )}
      </section>
    </div>
  );
}

export default Profile;