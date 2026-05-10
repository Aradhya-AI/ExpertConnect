import Booking from "../models/Booking.js";
import Expert from "../models/Expert.js";

const isSlotAvailableForExpert = (expert, date, timeSlot) => {
  const group = expert.availableSlots.find((slotGroup) => slotGroup.date === date);
  return Boolean(group?.slots.includes(timeSlot));
};

export const createBooking = async (req, res, next) => {
  try {
    const { expertId, name, email, phone, date, timeSlot, notes = "" } = req.body;

    if (!expertId || !name || !email || !phone || !date || !timeSlot) {
      res.status(400);
      throw new Error("Expert, name, email, phone, date, and time slot are required");
    }

    const expert = await Expert.findById(expertId);

    if (!expert) {
      res.status(404);
      throw new Error("Expert not found");
    }

    if (!isSlotAvailableForExpert(expert, date, timeSlot)) {
      res.status(400);
      throw new Error("Selected slot is not available for this expert");
    }

    const booking = await Booking.create({
      expertId,
      name,
      email,
      phone,
      date,
      timeSlot,
      notes
    });

    const populatedBooking = await Booking.findById(booking._id).populate("expertId", "name category");

    req.io.emit("slotBooked", {
      bookingId: booking._id,
      expertId: booking.expertId.toString(),
      date: booking.date,
      timeSlot: booking.timeSlot
    });

    res.status(201).json({
      message: "Booking created successfully",
      booking: populatedBooking
    });
  } catch (error) {
    next(error);
  }
};

export const getBookings = async (req, res, next) => {
  try {
    const { email } = req.query;

    if (!email) {
      res.status(400);
      throw new Error("Email query parameter is required");
    }

    const bookings = await Booking.find({ email: email.trim().toLowerCase() })
      .populate("expertId", "name category")
      .sort({ date: 1, timeSlot: 1 });

    res.json({ bookings });
  } catch (error) {
    next(error);
  }
};

export const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["Pending", "Confirmed", "Completed"];

    if (!allowedStatuses.includes(status)) {
      res.status(400);
      throw new Error("Status must be Pending, Confirmed, or Completed");
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate("expertId", "name category");

    if (!booking) {
      res.status(404);
      throw new Error("Booking not found");
    }

    res.json({
      message: "Booking status updated",
      booking
    });
  } catch (error) {
    next(error);
  }
};
