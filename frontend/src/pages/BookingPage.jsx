import { ArrowLeft, Send } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import SlotPicker from "../components/SlotPicker.jsx";
import api, { getApiError } from "../services/api.js";
import { createDemoBooking, getDemoExpertById } from "../services/demoStore.js";
import socket from "../socket/socket.js";
import { buildBookedSlotSet, makeSlotKey } from "../utils/slots.js";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  notes: ""
};

const BookingPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const [expert, setExpert] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState(location.state?.selectedDate || "");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(location.state?.selectedTimeSlot || "");
  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const bookedSet = useMemo(() => buildBookedSlotSet(bookedSlots), [bookedSlots]);

  const fetchExpert = async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await api.get(`/experts/${id}`);
      setExpert(data.expert);
      setBookedSlots(data.bookedSlots);
    } catch (err) {
      const demoData = getDemoExpertById(id);
      if (demoData) {
        setExpert(demoData.expert);
        setBookedSlots(demoData.bookedSlots);
        setError("");
      } else {
        setError(getApiError(err).message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpert();
  }, [id]);

  useEffect(() => {
    const handleSlotBooked = (slot) => {
      if (slot.expertId !== id) return;
      setBookedSlots((current) => {
        const exists = current.some(
          (item) => makeSlotKey(item.date, item.timeSlot) === makeSlotKey(slot.date, slot.timeSlot)
        );
        return exists ? current : [...current, slot];
      });
    };

    socket.on("slotBooked", handleSlotBooked);
    return () => socket.off("slotBooked", handleSlotBooked);
  }, [id]);

  const validateForm = () => {
    const errors = {};

    if (form.name.trim().length < 2) errors.name = "Name must be at least 2 characters";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = "Enter a valid email";
    if (!/^[0-9+\-\s()]{7,20}$/.test(form.phone.trim())) errors.phone = "Enter a valid phone number";
    if (!selectedDate) errors.date = "Choose a date";
    if (!selectedTimeSlot) errors.timeSlot = "Choose a time slot";
    if (form.notes.length > 500) errors.notes = "Notes cannot exceed 500 characters";
    if (bookedSet.has(makeSlotKey(selectedDate, selectedTimeSlot))) {
      errors.timeSlot = "This slot has just been booked. Please choose another.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccess("");
    setError("");

    if (!validateForm()) return;

    try {
      setSubmitting(true);
      const payload = {
        expertId: id,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        notes: form.notes.trim()
      };

      try {
        await api.post("/bookings", payload);
      } catch (apiError) {
        if (apiError.response) {
          throw apiError;
        }
        createDemoBooking(payload);
      }

      setSuccess("Your session has been booked successfully.");
      setForm(initialForm);
      setSelectedDate("");
      setSelectedTimeSlot("");
    } catch (err) {
      const apiError = getApiError(err);
      setError(apiError.message);
      setFieldErrors(apiError.fieldErrors);
    } finally {
      setSubmitting(false);
    }
  };

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: "" }));
  };

  if (loading) return <LoadingState label="Loading booking form..." />;
  if (error && !expert) return <ErrorState message={error} onRetry={fetchExpert} />;
  if (!expert) return null;

  return (
    <div className="space-y-6">
      <Link
        to={`/experts/${id}`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950"
      >
        <ArrowLeft size={16} />
        Back to expert
      </Link>

      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <aside className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
          <p className="text-sm font-semibold text-brand-700">{expert.category}</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-950">{expert.name}</h1>
          <p className="mt-2 text-sm text-slate-600">{expert.experience}+ years experience</p>
          <div className="mt-6">
            <h2 className="mb-4 text-lg font-bold text-slate-950">Choose a Slot</h2>
            <SlotPicker
              availableSlots={expert.availableSlots}
              bookedSet={bookedSet}
              selectedDate={selectedDate}
              selectedTimeSlot={selectedTimeSlot}
              onSelect={(date, timeSlot) => {
                setSelectedDate(date);
                setSelectedTimeSlot(timeSlot);
                setFieldErrors((current) => ({ ...current, date: "", timeSlot: "" }));
              }}
            />
            {(fieldErrors.date || fieldErrors.timeSlot) && (
              <p className="mt-3 text-sm text-red-700">{fieldErrors.date || fieldErrors.timeSlot}</p>
            )}
          </div>
        </aside>

        <section className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-bold text-slate-950">Book Your Session</h2>
          <p className="mt-2 text-sm text-slate-600">
            Selected: {selectedDate && selectedTimeSlot ? `${selectedDate} at ${selectedTimeSlot}` : "No slot selected"}
          </p>

          {success && (
            <div className="mt-5 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
              {success}
            </div>
          )}
          {error && (
            <div className="mt-5 rounded-md border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Name
                <input
                  value={form.name}
                  onChange={(event) => updateForm("name", event.target.value)}
                  className="focus-ring h-11 rounded-md border border-slate-200 px-3 font-normal"
                  placeholder="Your name"
                />
                {fieldErrors.name && <span className="text-xs text-red-700">{fieldErrors.name}</span>}
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Email
                <input
                  value={form.email}
                  onChange={(event) => updateForm("email", event.target.value)}
                  className="focus-ring h-11 rounded-md border border-slate-200 px-3 font-normal"
                  placeholder="you@example.com"
                />
                {fieldErrors.email && <span className="text-xs text-red-700">{fieldErrors.email}</span>}
              </label>
            </div>
            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              Phone
              <input
                value={form.phone}
                onChange={(event) => updateForm("phone", event.target.value)}
                className="focus-ring h-11 rounded-md border border-slate-200 px-3 font-normal"
                placeholder="+1 555 0100"
              />
              {fieldErrors.phone && <span className="text-xs text-red-700">{fieldErrors.phone}</span>}
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              Notes
              <textarea
                value={form.notes}
                onChange={(event) => updateForm("notes", event.target.value)}
                className="focus-ring min-h-32 rounded-md border border-slate-200 px-3 py-3 font-normal"
                placeholder="Share goals, context, or questions for the expert"
              />
              {fieldErrors.notes && <span className="text-xs text-red-700">{fieldErrors.notes}</span>}
            </label>
            <button
              type="submit"
              disabled={submitting}
              className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-bold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={17} />
              {submitting ? "Booking..." : "Confirm Booking"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default BookingPage;
