import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://bhajanclub-backend.onrender.com/api";

export const API_ORIGIN = new URL(API_BASE_URL).origin;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("bhajanclub_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export async function getEvents() {
  const { data } = await api.get("/events");

  if (!Array.isArray(data?.events)) {
    throw new Error("The events response has an unexpected format.");
  }

  return data.events;
}

export async function getVenues() {
  const { data } = await api.get("/venues");

  if (!Array.isArray(data?.venues)) {
    throw new Error("The venues response has an unexpected format.");
  }

  return data.venues;
}

export async function getFoods() {
  const { data } = await api.get("/foods");

  if (!Array.isArray(data?.foods)) {
    throw new Error("The food menu response has an unexpected format.");
  }

  return data.foods;
}

export async function createBooking({ eventId, quantity }) {
  const { data } = await api.post("/bookings", { eventId, quantity });

  if (!data?.booking) {
    throw new Error("The booking response has an unexpected format.");
  }

  return data;
}

export async function createOrder(items) {
  const { data } = await api.post("/orders", { items });

  if (!data?.order) {
    throw new Error("The food order response has an unexpected format.");
  }

  return data;
}

export async function getMyBookings() {
  const { data } = await api.get("/bookings/my-bookings");

  if (!Array.isArray(data?.bookings)) {
    throw new Error("The bookings response has an unexpected format.");
  }

  return data.bookings;
}

export async function createVenueBooking(bookingDetails) {
  const { data } = await api.post("/venue-bookings", bookingDetails);

  if (!data?.venueBooking) {
    throw new Error("The venue booking response has an unexpected format.");
  }

  return data.venueBooking;
}

export async function getMyVenueBookings() {
  const { data } = await api.get("/venue-bookings/my-bookings");

  if (!Array.isArray(data?.venueBookings)) {
    throw new Error("The venue bookings response has an unexpected format.");
  }

  return data.venueBookings;
}

export async function getMyOrders() {
  const { data } = await api.get("/orders/my-orders");

  if (!Array.isArray(data?.orders)) {
    throw new Error("The orders response has an unexpected format.");
  }

  return data.orders;
}

export async function updateBooking(bookingId, quantity) {
  const { data } = await api.patch(`/bookings/${bookingId}`, { quantity });
  if (!data?.booking) throw new Error("The updated booking response is invalid.");
  return data.booking;
}

export async function cancelBooking(bookingId) {
  const { data } = await api.patch(`/bookings/${bookingId}/cancel`);
  if (!data?.booking) throw new Error("The cancellation response is invalid.");
  return data.booking;
}

export async function updateVenueBooking(bookingId, bookingDetails) {
  const { data } = await api.patch(`/venue-bookings/${bookingId}`, bookingDetails);
  if (!data?.venueBooking) throw new Error("The updated venue booking response is invalid.");
  return data.venueBooking;
}

export async function cancelVenueBooking(bookingId) {
  const { data } = await api.patch(`/venue-bookings/${bookingId}/cancel`);
  if (!data?.venueBooking) throw new Error("The cancellation response is invalid.");
  return data.venueBooking;
}

export async function cancelOrder(orderId) {
  const { data } = await api.patch(`/orders/${orderId}/cancel`);
  if (!data?.order) throw new Error("The cancellation response is invalid.");
  return data;
}

export async function registerUser(userDetails) {
  const { data } = await api.post("/auth/register", userDetails);
  return data;
}

export async function loginUser(credentials) {
  const { data } = await api.post("/auth/login", credentials);

  if (!data?.token || !data?.user) {
    throw new Error("The login response has an unexpected format.");
  }

  return data;
}

export function getMediaUrl(path) {
  if (!path) return "";

  try {
    return new URL(path, `${API_ORIGIN}/`).toString();
  } catch {
    return "";
  }
}

export function getApiErrorMessage(error, fallback) {
  return error.response?.data?.message || error.message || fallback;
}

export default api;
