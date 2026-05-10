import { demoCategories, demoExperts } from "../data/demoExperts.js";

const storageKey = "expertconnect-demo-bookings";

const readBookings = () => {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "[]");
  } catch {
    return [];
  }
};

const writeBookings = (bookings) => {
  localStorage.setItem(storageKey, JSON.stringify(bookings));
};

export const getDemoExperts = ({ page = 1, limit = 6, search = "", category = "" } = {}) => {
  const normalizedSearch = search.trim().toLowerCase();
  const filtered = demoExperts.filter((expert) => {
    const matchesSearch = !normalizedSearch || expert.name.toLowerCase().includes(normalizedSearch);
    const matchesCategory = !category || expert.category === category;
    return matchesSearch && matchesCategory;
  });
  const start = (page - 1) * limit;

  return {
    experts: filtered.slice(start, start + limit),
    categories: demoCategories,
    pagination: {
      page,
      limit,
      total: filtered.length,
      pages: Math.ceil(filtered.length / limit) || 1
    }
  };
};

export const getDemoExpertById = (id) => {
  const expert = demoExperts.find((item) => item._id === id);
  if (!expert) return null;

  const bookedSlots = readBookings()
    .filter((booking) => booking.expertId?._id === id || booking.expertId === id)
    .map((booking) => ({
      date: booking.date,
      timeSlot: booking.timeSlot,
      status: booking.status
    }));

  return { expert, bookedSlots };
};

export const createDemoBooking = ({ expertId, name, email, phone, date, timeSlot, notes }) => {
  const expert = demoExperts.find((item) => item._id === expertId);
  if (!expert) {
    throw new Error("Expert not found");
  }

  const bookings = readBookings();
  const slotTaken = bookings.some(
    (booking) => booking.expertId?._id === expertId && booking.date === date && booking.timeSlot === timeSlot
  );

  if (slotTaken) {
    throw new Error("This time slot has already been booked");
  }

  const booking = {
    _id: `demo-booking-${Date.now()}`,
    expertId: { _id: expert._id, name: expert.name, category: expert.category },
    name,
    email: email.toLowerCase(),
    phone,
    date,
    timeSlot,
    notes,
    status: "Pending"
  };

  writeBookings([...bookings, booking]);
  return { message: "Booking created successfully", booking };
};

export const getDemoBookingsByEmail = (email) => {
  return {
    bookings: readBookings().filter((booking) => booking.email === email.trim().toLowerCase())
  };
};
