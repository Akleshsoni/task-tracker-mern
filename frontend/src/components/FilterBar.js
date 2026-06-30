import React from "react";

export default function FilterBar({ filters, setFilters, onClearCompleted, completedCount }) {
  const update = (key, val) => setFilters(f => ({ ...f, [key]: val }));

  return (
    <div className="filter-bar">
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search tasks..."
          value={filters.search || ""}
          onChange={e => update("search", e.target.value)}
        />
        {filters.search && (
          <button className="clear-search" onClick={() => update("search", "")}>✕</button>
        )}
      </div>

      <select value={filters.status || "all"} onChange={e => update("status", e.target.value)}>
        <option value="all">All Status</option>
        <option value="todo">📋 To Do</option>
        <option value="in-progress">🔄 In Progress</option>
        <option value="completed">✅ Completed</option>
      </select>

      <select value={filters.priority || "all"} onChange={e => update("priority", e.target.value)}>
        <option value="all">All Priority</option>
        <option value="high">🔴 High</option>
        <option value="medium">🟡 Medium</option>
        <option value="low">🟢 Low</option>
      </select>

      <select value={filters.sortBy || "createdAt"} onChange={e => update("sortBy", e.target.value)}>
        <option value="createdAt">Sort: Newest</option>
        <option value="dueDate">Sort: Due Date</option>
        <option value="priority">Sort: Priority</option>
        <option value="title">Sort: Title</option>
      </select>

      {completedCount > 0 && (
        <button className="btn btn-danger btn-sm" onClick={onClearCompleted}>
          🗑️ Clear {completedCount} completed
        </button>
      )}
    </div>
  );
}
