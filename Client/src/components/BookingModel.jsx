import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, X } from "lucide-react";
import { toast } from "react-toastify";
import FoodSelection from "./FoodSelection";
import { useAuth } from "../context/useAuth";
import {
  createBooking,
  createOrder,
  getApiErrorMessage,
  getFoods,
} from "../services/api";

function BookingModel({ event, onClose }) {
  const { user, updateUser } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [foods, setFoods] = useState([]);
  const [foodQuantities, setFoodQuantities] = useState({});
  const [foodsLoading, setFoodsLoading] = useState(true);
  const [foodsError, setFoodsError] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [foodOrderError, setFoodOrderError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);
  const [orderResult, setOrderResult] = useState(null);

  const maxTickets = Math.max(
    0,
    Math.min(
      Number(event?.totalSeats ?? 500) - Number(event?.bookedSeats ?? 0),
      500,
    ),
  );

  const selectedFoodItems = useMemo(
    () => Object.entries(foodQuantities)
      .filter(([, selectedQuantity]) => selectedQuantity > 0)
      .map(([foodId, selectedQuantity]) => ({ foodId, quantity: selectedQuantity })),
    [foodQuantities],
  );

  useEffect(() => {
    if (!event) return undefined;

    let active = true;
    getFoods()
      .then((menu) => {
        if (active) setFoods(menu);
      })
      .catch((requestError) => {
        if (active) setFoodsError(getApiErrorMessage(requestError, "Unable to load food menu."));
      })
      .finally(() => {
        if (active) setFoodsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [event]);

  useEffect(() => {
    if (!event) return undefined;

    function handleKeyDown(keyEvent) {
      if (keyEvent.key === "Escape" && !submitting) onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [event, onClose, submitting]);

  if (!event) return null;

  function changeFoodQuantity(foodId, foodQuantity) {
    setFoodQuantities((current) => ({ ...current, [foodId]: foodQuantity }));
  }

  async function handleSubmit(submitEvent) {
    submitEvent.preventDefault();
    setBookingError("");
    setFoodOrderError("");

    if (!user) {
      setBookingError("Please log in before booking tickets or ordering food.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > maxTickets) {
      setBookingError("Choose a ticket quantity within the remaining venue capacity.");
      return;
    }

    setSubmitting(true);

    try {
      const booking = await createBooking({ eventId: event._id, quantity });
      setBookingResult(booking.booking);
      toast.success("Your event booking is confirmed.");

      if (selectedFoodItems.length > 0) {
        try {
          const order = await createOrder(selectedFoodItems);
          setOrderResult(order);
          updateUser({ tokens: order.remainingTokens });
          toast.success("Your food order has been placed.");
        } catch (requestError) {
          const message = getApiErrorMessage(requestError, "Please try placing the food order again.");
          setFoodOrderError(
            `Your tickets are confirmed, but the food order failed: ${message}`,
          );
          toast.error(`Food order failed: ${message}`);
        }
      }
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, "Unable to complete your booking.");
      setBookingError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/60 p-4"
      onMouseDown={(mouseEvent) => {
        if (mouseEvent.target === mouseEvent.currentTarget && !submitting) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-hidden rounded-2xl bg-[#fffaf4] shadow-2xl sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-orange-100 bg-white p-4 sm:gap-4 sm:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Reserve your place
            </p>
            <h2 id="booking-title" className="mt-2 break-words text-lg font-bold text-gray-900 sm:text-2xl">
              {bookingResult ? "Booking confirmation" : event.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close booking dialog"
            className="rounded-full p-2 text-gray-500 transition hover:bg-orange-50 hover:text-orange-700 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {bookingResult ? (
          <div className="overflow-y-auto p-4 sm:p-8">
            <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-green-800 sm:p-5">
              <h3 className="text-base font-bold sm:text-lg">Your tickets are confirmed</h3>
              <p className="mt-2 text-sm">
                Booking reference: <strong>{bookingResult.bookingId}</strong>
              </p>
              <p className="mt-1 text-sm">
                {bookingResult.quantity} ticket{bookingResult.quantity === 1 ? "" : "s"} · ₹
                {Number(bookingResult.totalAmount).toLocaleString("en-IN")}
              </p>
              <p className="mt-2 text-xs text-green-700">
                Payment is pending; no payment was processed by this demo booking.
              </p>
            </div>
            {orderResult && (
              <p className="mt-4 rounded-xl bg-white p-4 text-sm text-gray-700">
                Food order placed for {orderResult.order.totalTokens} tokens. Remaining balance:{" "}
                {orderResult.remainingTokens} tokens.
              </p>
            )}
            {foodOrderError && (
              <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                {foodOrderError}
              </p>
            )}
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="max-h-[calc(100dvh-11rem)] space-y-5 overflow-y-auto p-4 sm:max-h-[65vh] sm:space-y-7 sm:p-6 lg:p-8">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-600">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={17} className="text-orange-600" aria-hidden="true" />
                  {event.date
                    ? new Date(event.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "Date to be announced"}
                </span>
                <span className="font-semibold text-orange-700">
                  ₹{Number(event.ticketPrice).toLocaleString("en-IN")} per ticket
                </span>
              </div>

              <div className="rounded-2xl bg-white p-4 sm:p-5">
                <label htmlFor="ticket-quantity" className="block font-semibold text-gray-900">
                  Number of tickets
                </label>
                <p className="mt-1 text-sm text-gray-500">
                  {maxTickets} ticket{maxTickets === 1 ? "" : "s"} remaining (maximum 500 attendees)
                </p>
                <input
                  id="ticket-quantity"
                  type="number"
                  min="1"
                  max={maxTickets}
                  step="1"
                  value={quantity}
                  onChange={(changeEvent) => setQuantity(Number(changeEvent.target.value))}
                  disabled={maxTickets === 0}
                  required
                  className="mt-4 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 disabled:bg-gray-100"
                />
              </div>

              <section>
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                  <div>
                    <h3 className="text-base font-bold text-gray-900 sm:text-lg">Add food</h3>
                    <p className="mt-1 text-xs text-gray-500 sm:text-sm">Food is optional and charged in tokens.</p>
                  </div>
                  {foods.length > 0 && (
                    <span className="text-sm font-semibold text-orange-700">
                      {selectedFoodItems.reduce((sum, item) => {
                        const food = foods.find((entry) => entry._id === item.foodId);
                        return sum + (food?.price || 0) * item.quantity;
                      }, 0)}{" "}
                      tokens
                    </span>
                  )}
                </div>

                {foodsLoading && <p role="status" className="text-sm text-gray-500">Loading menu...</p>}
                {foodsError && <p role="alert" className="text-sm text-red-600">{foodsError}</p>}
                {!foodsLoading && !foodsError && foods.length === 0 && (
                  <p className="rounded-xl bg-white p-4 text-sm text-gray-500">
                    No food items are available right now.
                  </p>
                )}
                {!foodsLoading && foods.length > 0 && (
                  <FoodSelection
                    foods={foods}
                    quantities={foodQuantities}
                    onQuantityChange={changeFoodQuantity}
                  />
                )}
              </section>

              {bookingError && (
                <div role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                  {bookingError}
                  {!user && (
                    <Link to="/login" onClick={onClose} className="ml-1 font-bold underline">
                      Log in
                    </Link>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-orange-100 bg-white p-4 sm:flex-row sm:justify-end sm:gap-3 sm:p-5">
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="w-full rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:opacity-50 sm:w-auto sm:px-5 sm:py-3"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || maxTickets === 0}
                className="w-full rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-5 sm:py-3"
              >
                {submitting ? "Confirming..." : "Confirm booking"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

export default BookingModel;