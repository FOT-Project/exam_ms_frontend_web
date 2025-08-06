import React from "react";

export function ExamActionsGrid({
  onMarkAttendance,
  onAddDetails,
  onAddRequest,
}) {
  return (
    <div className="exam-actions-grid">
      <div className="action-card" onClick={onMarkAttendance}>
        {/* Insert icon for attendance */}
        <h3>Mark Attendance</h3>
      </div>
      <div className="action-card" onClick={onAddDetails}>
        {/* Insert icon for details */}
        <h3>Add Details</h3>
      </div>
      <div className="action-card" onClick={onAddRequest}>
        {/* Insert icon for request */}
        <h3>Add Request</h3>
      </div>
    </div>
  );
}
