import { Search } from "lucide-react";
import { useState } from "react";
import api from "../services/api.js";
import { getDemoBookingsByEmail } from "../services/demoStore.js";

const statusClass = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200"
};

const MyBookingsPage = () => {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSearched(true);

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      setBookings([]);
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.get("/bookings", { params: { email: email.trim() } });
      setBookings(data.bookings);
    } catch (err) {
      const data = getDemoBookingsByEmail(email);
      setBookings(data.bookings);
      setError("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Session history</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">My Bookings</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Search with the email address used during booking.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-soft sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search bookings by email</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="focus-ring h-11 w-full rounded-md border border-slate-200 bg-white pl-10 pr-3 text-sm"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="focus-ring h-11 rounded-md bg-brand-600 px-5 text-sm font-bold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <div className="mb-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">{error}</div>}

      <section className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-soft">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
              <tr>
                <th className="px-5 py-3">Expert Name</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Time Slot</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td className="px-5 py-4 font-semibold text-slate-950">{booking.expertId?.name || "Expert"}</td>
                  <td className="px-5 py-4 text-slate-600">{booking.date}</td>
                  <td className="px-5 py-4 text-slate-600">{booking.timeSlot}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-md border px-2.5 py-1 text-xs font-bold ${statusClass[booking.status]}`}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
              {!loading && searched && bookings.length === 0 && !error && (
                <tr>
                  <td colSpan="4" className="px-5 py-8 text-center text-slate-500">
                    No bookings found for this email.
                  </td>
                </tr>
              )}
              {!searched && (
                <tr>
                  <td colSpan="4" className="px-5 py-8 text-center text-slate-500">
                    Enter an email address to view bookings.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default MyBookingsPage;
