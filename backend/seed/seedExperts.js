import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Booking from "../models/Booking.js";
import Expert from "../models/Expert.js";

dotenv.config();

const availableSlots = [
  {
    date: "2026-05-11",
    slots: ["09:00 AM", "10:30 AM", "02:00 PM", "04:30 PM"]
  },
  {
    date: "2026-05-12",
    slots: ["09:30 AM", "11:00 AM", "01:30 PM", "05:00 PM"]
  },
  {
    date: "2026-05-13",
    slots: ["08:30 AM", "12:00 PM", "03:00 PM", "06:00 PM"]
  }
];

const experts = [
  {
    name: "Dr. Aisha Raman",
    category: "Career Coaching",
    experience: 12,
    rating: 4.9,
    bio: "Career strategist helping mid-career professionals move into leadership roles with practical interview, negotiation, and positioning guidance.",
    availableSlots
  },
  {
    name: "Marcus Lee",
    category: "Product Strategy",
    experience: 10,
    rating: 4.8,
    bio: "Former SaaS product lead specializing in discovery, roadmap prioritization, GTM alignment, and high-signal product reviews.",
    availableSlots
  },
  {
    name: "Priya Mehta",
    category: "Software Architecture",
    experience: 14,
    rating: 4.9,
    bio: "Full-stack architect advising teams on MERN, microservices, observability, and scalable delivery practices.",
    availableSlots
  },
  {
    name: "Noah Williams",
    category: "Financial Planning",
    experience: 9,
    rating: 4.7,
    bio: "Financial planning expert focused on budgeting, investment basics, debt strategy, and long-term financial confidence.",
    availableSlots
  },
  {
    name: "Elena Petrova",
    category: "UX Research",
    experience: 11,
    rating: 4.8,
    bio: "UX researcher helping teams plan interviews, synthesize insights, and build evidence-backed product experiences.",
    availableSlots
  },
  {
    name: "Daniel Okafor",
    category: "Marketing",
    experience: 8,
    rating: 4.6,
    bio: "Growth marketer with a practical focus on positioning, lifecycle campaigns, acquisition experiments, and analytics.",
    availableSlots
  },
  {
    name: "Sarah Chen",
    category: "Data Science",
    experience: 13,
    rating: 4.9,
    bio: "Data science leader advising on model evaluation, analytics strategy, forecasting, and responsible AI implementation.",
    availableSlots
  },
  {
    name: "Arjun Kapoor",
    category: "Legal Consulting",
    experience: 15,
    rating: 4.7,
    bio: "Startup legal advisor covering contracts, compliance basics, founder agreements, and operational risk reviews.",
    availableSlots
  }
];

const seedExperts = async () => {
  try {
    await connectDB();
    await Booking.deleteMany();
    await Expert.deleteMany();
    await Expert.insertMany(experts);
    console.log("Seed data inserted successfully");
    process.exit(0);
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    process.exit(1);
  }
};

seedExperts();
