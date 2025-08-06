import React from "react";

export function ExamSessionList({ sessions, onSelect }) {
  return (
    <div className="exam-session-list">
      {sessions.map((session) => (
        <button key={session.code} onClick={() => onSelect(session)}>
          {session.code}
        </button>
      ))}
    </div>
  );
}
