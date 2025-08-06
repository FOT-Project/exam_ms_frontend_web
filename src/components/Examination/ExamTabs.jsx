import React from "react";

export function ExamTabs({ tabs, active, onTabChange }) {
  return (
    <div className="exam-tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={active === tab ? "active" : ""}
          onClick={() => onTabChange(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
