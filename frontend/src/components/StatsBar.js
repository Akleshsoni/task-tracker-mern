import React from "react";

export default function StatsBar({ stats }) {
  if (!stats) return null;
  const { total, byStatus, byPriority, completionRate } = stats;

  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-val">{total}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-val todo">{byStatus.todo}</span>
        <span className="stat-label">To Do</span>
      </div>
      <div className="stat-item">
        <span className="stat-val inprogress">{byStatus.inProgress}</span>
        <span className="stat-label">In Progress</span>
      </div>
      <div className="stat-item">
        <span className="stat-val completed">{byStatus.completed}</span>
        <span className="stat-label">Completed</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-val high">{byPriority.high}</span>
        <span className="stat-label">🔴 High</span>
      </div>
      <div className="stat-item">
        <span className="stat-val medium">{byPriority.medium}</span>
        <span className="stat-label">🟡 Medium</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item completion">
        <div className="completion-circle">
          <svg viewBox="0 0 36 36">
            <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path className="circle-fill" strokeDasharray={`${completionRate}, 100`}
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <text x="18" y="20.5" className="circle-text">{completionRate}%</text>
          </svg>
        </div>
        <span className="stat-label">Done</span>
      </div>
    </div>
  );
}
