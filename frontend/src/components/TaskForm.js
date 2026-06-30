import React, { useState, useEffect } from "react";

const EMPTY = { title: "", description: "", status: "todo", priority: "medium", dueDate: "", tags: "" };

export default function TaskForm({ onSubmit, editTask, onCancel }) {
  const [form,   setForm]   = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editTask) {
      setForm({
        title:       editTask.title       || "",
        description: editTask.description || "",
        status:      editTask.status      || "todo",
        priority:    editTask.priority    || "medium",
        dueDate:     editTask.dueDate ? editTask.dueDate.split("T")[0] : "",
        tags:        (editTask.tags || []).join(", "),
      });
    } else {
      setForm(EMPTY);
    }
    setErrors({});
  }, [editTask]);

  const validate = () => {
    const e = {};
    if (!form.title.trim())         e.title = "Title is required";
    else if (form.title.trim().length < 3) e.title = "Title must be at least 3 characters";
    else if (form.title.length > 100)       e.title = "Title cannot exceed 100 characters";
    if (form.description.length > 500)      e.description = "Description cannot exceed 500 characters";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await onSubmit({
        ...form,
        title:  form.title.trim(),
        tags:   form.tags.split(",").map(t => t.trim()).filter(Boolean),
        dueDate: form.dueDate || null,
      });
      if (!editTask) setForm(EMPTY);
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || "Something went wrong" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2 className="form-title">{editTask ? "✏️ Edit Task" : "➕ Add New Task"}</h2>

      {errors.submit && <div className="alert alert-error">{errors.submit}</div>}

      <div className="form-group">
        <label>Title <span className="required">*</span></label>
        <input name="title" value={form.title} onChange={handleChange}
               placeholder="Enter task title..." className={errors.title ? "error" : ""} />
        {errors.title && <span className="field-error">{errors.title}</span>}
        <span className="char-count">{form.title.length}/100</span>
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange}
                  placeholder="Add more details..." rows={3}
                  className={errors.description ? "error" : ""} />
        {errors.description && <span className="field-error">{errors.description}</span>}
        <span className="char-count">{form.description.length}/500</span>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="todo">📋 To Do</option>
            <option value="in-progress">🔄 In Progress</option>
            <option value="completed">✅ Completed</option>
          </select>
        </div>
        <div className="form-group">
          <label>Priority</label>
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
        </div>
        <div className="form-group">
          <label>Due Date</label>
          <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
        </div>
      </div>

      <div className="form-group">
        <label>Tags <span className="hint">(comma separated)</span></label>
        <input name="tags" value={form.tags} onChange={handleChange}
               placeholder="e.g. frontend, urgent, review" />
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        )}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Saving..." : editTask ? "Update Task" : "Add Task"}
        </button>
      </div>
    </form>
  );
}
