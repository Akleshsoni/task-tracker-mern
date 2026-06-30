import { useState, useEffect, useCallback, useMemo } from "react";
import * as api from "../api/tasks";

export function useTasks(filters) {
  const [tasks,   setTasks]   = useState([]);
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  // Serialize filters into a stable primitive so useCallback's dependency
  // array can safely reference it (objects would cause infinite re-creation).
  const filtersKey = useMemo(() => JSON.stringify(filters), [filters]);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [tasksRes, statsRes] = await Promise.all([
        api.getTasks(JSON.parse(filtersKey)),
        api.getStats(),
      ]);
      setTasks(tasksRes.data.data);
      setStats(statsRes.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  }, [filtersKey]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = async (data) => {
    const res = await api.createTask(data);
    fetchTasks();
    return res.data;
  };

  const updateTask = async (id, data) => {
    const res = await api.updateTask(id, data);
    fetchTasks();
    return res.data;
  };

  const toggleStatus = async (id, currentStatus) => {
    const next = { todo: "in-progress", "in-progress": "completed", completed: "todo" };
    await api.updateStatus(id, next[currentStatus]);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await api.deleteTask(id);
    fetchTasks();
  };

  const clearCompleted = async () => {
    await api.clearCompleted();
    fetchTasks();
  };

  return { tasks, stats, loading, error, createTask, updateTask, toggleStatus, deleteTask, clearCompleted, refetch: fetchTasks };
}
