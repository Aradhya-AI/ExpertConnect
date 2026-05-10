export const makeSlotKey = (date, timeSlot) => `${date}__${timeSlot}`;

export const buildBookedSlotSet = (bookedSlots = []) => {
  return new Set(bookedSlots.map((slot) => makeSlotKey(slot.date, slot.timeSlot)));
};

export const isSlotBooked = (bookedSet, date, timeSlot) => {
  return bookedSet.has(makeSlotKey(date, timeSlot));
};
