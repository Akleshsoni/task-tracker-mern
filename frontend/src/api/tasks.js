import axios from "axios";

const API_BASE = process.env.REACT_APP_API_URL || "/api/tasks";

const api = axios.create({ baseURL: API_BASE });

export const getTasks    = (params) => api.get("/", { params });
export const getStats    = ()       => api.get("/stats");
export const getTask     = (id)     => api.get(`/${id}`);
export const createTask  = (data)   => api.post("/", data);
export const updateTask  = (id, data) => api.put(`/${id}`, data);
export const updateStatus = (id, status) => api.patch(`/${id}/status`, { status });
export const deleteTask  = (id)     => api.delete(`/${id}`);
export const clearCompleted = ()    => api.delete("/");
