function validateVenueBookingInput(input, capacity, now = new Date()) {
  const { bookingDate, startTime, endTime, attendees, purpose = "" } = input || {};

  if (typeof bookingDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
    return { error: "Please provide a valid booking date." };
  }

  const parsedDate = new Date(`${bookingDate}T00:00:00.000Z`);
  if (
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== bookingDate
  ) {
    return { error: "Please provide a valid booking date." };
  }

  if (bookingDate < now.toISOString().slice(0, 10)) {
    return { error: "Venue bookings cannot be made for past dates." };
  }

  const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/;
  const startMatch = typeof startTime === "string" ? startTime.match(timePattern) : null;
  const endMatch = typeof endTime === "string" ? endTime.match(timePattern) : null;

  if (!startMatch || !endMatch) {
    return { error: "Please provide valid start and end times." };
  }

  const startMinute = Number(startMatch[1]) * 60 + Number(startMatch[2]);
  const endMinute = Number(endMatch[1]) * 60 + Number(endMatch[2]);

  if (endMinute <= startMinute) {
    return { error: "End time must be later than start time." };
  }

  if (!Number.isInteger(attendees) || attendees < 1) {
    return { error: "Please enter a valid number of attendees." };
  }

  if (!Number.isInteger(capacity) || capacity < 1 || attendees > capacity) {
    return { error: `Attendees cannot exceed the venue capacity of ${capacity}.` };
  }

  if (typeof purpose !== "string") {
    return { error: "Purpose must be text." };
  }

  const normalizedPurpose = purpose.trim();
  if (normalizedPurpose.length > 500) {
    return { error: "Purpose must be 500 characters or fewer." };
  }

  return {
    bookingDate: parsedDate,
    startTime,
    endTime,
    attendees,
    purpose: normalizedPurpose,
    timeSlotKeys: Array.from(
      { length: endMinute - startMinute },
      (_, index) => startMinute + index,
    ),
  };
}

module.exports = { validateVenueBookingInput };
