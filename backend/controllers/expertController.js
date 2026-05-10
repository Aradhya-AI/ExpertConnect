import Booking from "../models/Booking.js";
import Expert from "../models/Expert.js";

export const getExperts = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 6, 1), 50);
    const skip = (page - 1) * limit;
    const { category, search } = req.query;

    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.name = { $regex: search.trim(), $options: "i" };
    }

    const [experts, total, categories] = await Promise.all([
      Expert.find(filter).sort({ rating: -1, name: 1 }).skip(skip).limit(limit),
      Expert.countDocuments(filter),
      Expert.distinct("category")
    ]);

    res.json({
      experts,
      categories: categories.sort(),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit) || 1
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getExpertById = async (req, res, next) => {
  try {
    const expert = await Expert.findById(req.params.id);

    if (!expert) {
      res.status(404);
      throw new Error("Expert not found");
    }

    const bookings = await Booking.find({ expertId: expert._id }).select("date timeSlot status");

    res.json({
      expert,
      bookedSlots: bookings.map((booking) => ({
        date: booking.date,
        timeSlot: booking.timeSlot,
        status: booking.status
      }))
    });
  } catch (error) {
    next(error);
  }
};
