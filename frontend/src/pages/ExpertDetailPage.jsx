import { ArrowLeft, CalendarDays, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import SlotPicker from "../components/SlotPicker.jsx";
import api, { getApiError } from "../services/api.js";
import { getDemoExpertById } from "../services/demoStore.js";
import socket from "../socket/socket.js";
import { buildBookedSlotSet, makeSlotKey } from "../utils/slots.js";

const ExpertDetailPage = () => {
  const { id } = useParams();
  const [expert, setExpert] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");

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

  if (loading) return <LoadingState label="Loading expert details..." />;
  if (error) return <ErrorState message={error} onRetry={fetchExpert} />;
  if (!expert) return null;

  return (
    <div className="space-y-6">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950">
        <ArrowLeft size={16} />
        Back to experts
      </Link>

      <section className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <div className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-brand-700">{expert.category}</p>
              <h1 className="mt-2 text-3xl font-bold text-slate-950">{expert.name}</h1>
              <p className="mt-2 text-slate-600">{expert.experience}+ years experience</p>
            </div>
            <div className="flex w-fit items-center gap-1 rounded-md bg-amber-50 px-3 py-1.5 font-semibold text-amber-700">
              <Star size={17} fill="currentColor" />
              {expert.rating.toFixed(1)}
            </div>
          </div>
          <p className="mt-6 leading-7 text-slate-700">{expert.bio}</p>
        </div>

        <aside className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
          <div className="mb-5 flex items-center gap-2">
            <CalendarDays className="text-brand-600" size={20} />
            <h2 className="text-lg font-bold text-slate-950">Available Slots</h2>
          </div>
          <SlotPicker
            availableSlots={expert.availableSlots}
            bookedSet={bookedSet}
            selectedDate={selectedDate}
            selectedTimeSlot={selectedTimeSlot}
            onSelect={(date, timeSlot) => {
              setSelectedDate(date);
              setSelectedTimeSlot(timeSlot);
            }}
          />
          <Link
            to={`/book/${expert._id}`}
            state={{ selectedDate, selectedTimeSlot }}
            className="focus-ring mt-6 block rounded-md bg-brand-600 px-4 py-3 text-center text-sm font-bold text-white hover:bg-brand-700"
          >
            Book Session
          </Link>
        </aside>
      </section>
    </div>
  );
};

export default ExpertDetailPage;
