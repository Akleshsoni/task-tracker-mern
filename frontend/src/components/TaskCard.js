import React from "react";

const STATUS_LABELS  = { todo: "📋 To Do", "in-progress": "🔄 In Progress", completed: "✅ Done" };
const STATUS_NEXT    = { todo: "Start",    "in-progress": "Complete",        completed: "Reset" };
const PRIORITY_ICONS = { low: "🟢", medium: "🟡", high: "🔴" };

export default function TaskCard({ task, onEdit, onDelete, onToggleStatus }) {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "completed";

  return (
    <div className={`task-card priority-${task.priority} status-${task.status} ${isOverdue ? "overdue" : ""}`}>
      {/* Header */}
      <div className="card-header">
        <div className="card-badges">
          <span className={`badge badge-status status-${task.status}`}>{STATUS_LABELS[task.status]}</span>
          <span className={`badge badge-priority priority-${task.priority}`}>
            {PRIORITY_ICONS[task.priority]} {task.priority}
          </span>
          {isOverdue && <span className="badge badge-overdue">⚠️ Overdue</span>}
        </div>
        <div className="card-actions">
          <button className="icon-btn edit-btn"   onClick={() => onEdit(task)}   title="Edit">✏️</button>
          <button className="icon-btn delete-btn" onClick={() => onDelete(task._id)} title="Delete">🗑️</button>
        </div>
      </div>

      {/* Body */}
      <h3 className={`card-title ${task.status === "completed" ? "completed-text" : ""}`}>
        {task.title}
      </h3>
      {task.description && <p className="card-desc">{task.description}</p>}

      {/* Tags */}
      {task.tags?.length > 0 && (
        <div className="card-tags">
          {task.tags.map(tag => <span key={tag} className="tag">#{tag}</span>)}
        </div>
      )}

      {/* Footer */}
      <div className="card-footer">
        <div className="card-meta">
          {task.dueDate && (
            <span className={`due-date ${isOverdue ? "overdue-text" : ""}`}>
              📅 {new Date(task.dueDate).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" })}
            </span>
          )}
          <span className="created-date">
            🕐 {new Date(task.createdAt).toLocaleDateString("en-IN", { day:"numeric", month:"short" })}
          </span>
        </div>
        <button
          className={`btn btn-sm btn-toggle status-${task.status}`}
          onClick={() => onToggleStatus(task._id, task.status)}
        >
          {STATUS_NEXT[task.status]} →
        </button>
      </div>
    </div>
  );
}
