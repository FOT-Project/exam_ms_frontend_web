export default function CalendarComponent({ selectedDate, onChange }) {
  return (
    <div className="calendar-component">
      {/* Integrate calendar library later */}
      <p>
        [Calendar for {selectedDate?.toLocaleDateString() || "Pick a date"}]
      </p>
    </div>
  );
}
