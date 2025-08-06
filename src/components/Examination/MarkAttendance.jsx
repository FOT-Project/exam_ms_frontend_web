import Button from "../Common/Button";
export default function MarkAttendance({ students, onMark }) {
  // `students` is an array of { name, present (bool) }
  return (
    <div className="mark-attendance">
      <input className="search-bar" placeholder="Search..." />
      <div className="student-list-grid">
        {students.map((student, idx) => (
          <div
            key={idx}
            className={`student-cell ${student.present ? "present" : ""}`}
            onClick={() => onMark(student)}
          >
            {student.name}
          </div>
        ))}
      </div>
      <Button>Submit Attendance</Button>
    </div>
  );
}
