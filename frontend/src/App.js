import React, { useState } from "react";
import { useTasks }       from "./hooks/useTasks";
import { useToast, ToastContainer } from "./components/Toast";
import TaskForm  from "./components/TaskForm";
import TaskCard  from "./components/TaskCard";
import FilterBar from "./components/FilterBar";
import StatsBar  from "./components/StatsBar";
import Modal     from "./components/Modal";
import "./styles/app.css";

export default function App() {
  const [filters,  setFilters]  = useState({ status: "all", priority: "all", search: "", sortBy: "createdAt" });
  const [editTask, setEditTask] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const { tasks, stats, loading, error, createTask, updateTask, toggleStatus, deleteTask, clearCompleted } = useTasks(filters);
  const { toasts, addToast } = useToast();

  const handleCreate = async (data) => {
    try {
      await createTask(data);
      addToast("Task created successfully!");
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to create task", "error");
      throw err;
    }
  };

  const handleUpdate = async (data) => {
    try {
      await updateTask(editTask._id, data);
      addToast("Task updated successfully!");
      setShowModal(false);
      setEditTask(null);
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to update task", "error");
      throw err;
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      addToast("Task deleted!", "info");
      setConfirmDelete(null);
    } catch {
      addToast("Failed to delete task", "error");
    }
  };

  const handleToggle = async (id, status) => {
    try {
      await toggleStatus(id, status);
      addToast("Status updated!");
    } catch {
      addToast("Failed to update status", "error");
    }
  };

  const handleClearCompleted = async () => {
    try {
      await clearCompleted();
      addToast("Completed tasks cleared!", "info");
    } catch {
      addToast("Failed to clear tasks", "error");
    }
  };

  const openEdit = (task) => { setEditTask(task); setShowModal(true); };
  const completedCount = stats?.byStatus?.completed || 0;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="brand">
            <span className="brand-icon">✅</span>
            <div>
              <h1 className="brand-name">TaskTracker</h1>
              <p className="brand-sub">Stay organised, stay productive</p>
            </div>
          </div>
          <StatsBar stats={stats} />
        </div>
      </header>

      <main className="app-main">
        <section className="create-section">
          <TaskForm onSubmit={handleCreate} />
        </section>

        <FilterBar
          filters={filters}
          setFilters={setFilters}
          onClearCompleted={handleClearCompleted}
          completedCount={completedCount}
        />

        <section className="tasks-section">
          {error && (
            <div className="alert alert-error">
              ❌ {error} — Make sure the backend server is running on port 5000
            </div>
          )}

          {loading ? (
            <div className="loading-state">
              <div className="spinner" />
              <p>Loading tasks...</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No tasks found</h3>
              <p>{Object.values(filters).some(v => v && v !== "all") ? "Try adjusting your filters" : "Add your first task above!"}</p>
            </div>
          ) : (
            <>
              <div className="tasks-count">Showing <strong>{tasks.length}</strong> task{tasks.length !== 1 ? "s" : ""}</div>
              <div className="task-grid">
                {tasks.map(task => (
                  <TaskCard key={task._id} task={task}
                    onEdit={openEdit}
                    onDelete={(id) => setConfirmDelete(id)}
                    onToggleStatus={handleToggle}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      </main>

      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditTask(null); }}>
        <TaskForm editTask={editTask} onSubmit={handleUpdate}
          onCancel={() => { setShowModal(false); setEditTask(null); }} />
      </Modal>

      <Modal isOpen={!!confirmDelete} onClose={() => setConfirmDelete(null)}>
        <div className="confirm-dialog">
          <div className="confirm-icon">🗑️</div>
          <h3>Delete Task?</h3>
          <p>This action cannot be undone.</p>
          <div className="confirm-actions">
            <button className="btn btn-secondary" onClick={() => setConfirmDelete(null)}>Cancel</button>
            <button className="btn btn-danger" onClick={() => handleDelete(confirmDelete)}>Delete</button>
          </div>
        </div>
      </Modal>

      <ToastContainer toasts={toasts} />
    </div>
  );
}
