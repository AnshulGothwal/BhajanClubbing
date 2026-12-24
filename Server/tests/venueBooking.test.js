const assert = require("node:assert/strict");
const test = require("node:test");
const VenueBooking = require("../models/VenueBooking");
const { validateVenueBookingInput } = require("../utils/venueBookingUtils");

const now = new Date("2026-12-17T12:00:00.000Z");
const validInput = {
  bookingDate: "2026-12-18",
  startTime: "10:00",
  endTime: "11:00",
  attendees: 10,
};

test("validates date and time fields and generates half-open minute slots", () => {
  const result = validateVenueBookingInput({
    ...validInput,
    startTime: "10:00",
    endTime: "10:02",
  }, 50, now);

  assert.equal(result.error, undefined);
  assert.deepEqual(result.timeSlotKeys, [600, 601]);
});

test("rejects past and impossible calendar dates", () => {
  assert.match(
    validateVenueBookingInput({ ...validInput, bookingDate: "2026-12-16" }, 50, now).error,
    /past dates/,
  );
  assert.match(
    validateVenueBookingInput({ ...validInput, bookingDate: "2026-02-30" }, 50, now).error,
    /valid booking date/,
  );
});

test("rejects invalid time order and attendee counts above venue capacity", () => {
  assert.match(
    validateVenueBookingInput({ ...validInput, endTime: "10:00" }, 50, now).error,
    /later than start time/,
  );
  assert.match(
    validateVenueBookingInput({ ...validInput, attendees: 51 }, 50, now).error,
    /venue capacity/,
  );
  assert.match(
    validateVenueBookingInput({ ...validInput, attendees: 0 }, 50, now).error,
    /valid number of attendees/,
  );
});

test("the confirmed multikey index serializes overlapping time slots", () => {
  const timeIndex = VenueBooking.schema.indexes().find(
    ([fields]) => Object.hasOwn(fields, "timeSlotKeys"),
  );

  assert.ok(timeIndex);
  assert.equal(timeIndex[1].unique, true);
  assert.deepEqual(timeIndex[1].partialFilterExpression, { bookingStatus: "confirmed" });

  const firstBooking = validateVenueBookingInput({
    ...validInput,
    startTime: "10:00",
    endTime: "11:00",
  }, 50, now);
  const adjacentBooking = validateVenueBookingInput({
    ...validInput,
    startTime: "11:00",
    endTime: "12:00",
  }, 50, now);
  const overlappingBooking = validateVenueBookingInput({
    ...validInput,
    startTime: "10:59",
    endTime: "11:30",
  }, 50, now);

  assert.equal(
    firstBooking.timeSlotKeys.some((slot) => adjacentBooking.timeSlotKeys.includes(slot)),
    false,
  );
  assert.equal(
    firstBooking.timeSlotKeys.some((slot) => overlappingBooking.timeSlotKeys.includes(slot)),
    true,
  );
});
