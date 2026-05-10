import { isSlotBooked } from "../utils/slots.js";

const SlotPicker = ({ availableSlots, bookedSet, selectedDate, selectedTimeSlot, onSelect }) => {
  if (!availableSlots?.length) {
    return <p className="text-sm text-slate-500">No slots are available right now.</p>;
  }

  return (
    <div className="space-y-5">
      {availableSlots.map((group) => (
        <section key={group.date}>
          <h3 className="mb-3 text-sm font-bold text-slate-800">
            {new Date(`${group.date}T00:00:00`).toLocaleDateString(undefined, {
              weekday: "long",
              month: "short",
              day: "numeric",
              year: "numeric"
            })}
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {group.slots.map((slot) => {
              const booked = isSlotBooked(bookedSet, group.date, slot);
              const selected = selectedDate === group.date && selectedTimeSlot === slot;

              return (
                <button
                  key={slot}
                  type="button"
                  disabled={booked}
                  onClick={() => onSelect(group.date, slot)}
                  className={`focus-ring rounded-md border px-3 py-2 text-sm font-semibold transition ${
                    selected
                      ? "border-brand-600 bg-brand-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-brand-500 hover:text-brand-700"
                  } disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400`}
                >
                  {slot}
                  {booked && <span className="block text-xs font-medium">Booked</span>}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

export default SlotPicker;
