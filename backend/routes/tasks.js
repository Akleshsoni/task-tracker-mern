const express = require("express");
const router  = express.Router();
const Task    = require("../models/Task");

// ── GET /api/tasks — Get all tasks (with filter + sort + search) ──────────────
router.get("/", async (req, res) => {
  try {
    const { status, priority, search, sortBy = "createdAt", order = "desc" } = req.query;
    const filter = {};

    if (status   && status   !== "all") filter.status   = status;
    if (priority && priority !== "all") filter.priority = priority;
    if (search) {
      filter.$or = [
        { title:       { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const sortOrder = order === "asc" ? 1 : -1;
    const tasks = await Task.find(filter).sort({ [sortBy]: sortOrder });

    res.json({
      success: true,
      count:   tasks.length,
      data:    tasks,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/tasks/stats — Task statistics ────────────────────────────────────
router.get("/stats", async (req, res) => {
  try {
    const [total, todo, inProgress, completed, high, medium, low] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: "todo" }),
      Task.countDocuments({ status: "in-progress" }),
      Task.countDocuments({ status: "completed" }),
      Task.countDocuments({ priority: "high" }),
      Task.countDocuments({ priority: "medium" }),
      Task.countDocuments({ priority: "low" }),
    ]);

    res.json({
      success: true,
      data: {
        total,
        byStatus:   { todo, inProgress, completed },
        byPriority: { high, medium, low },
        completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/tasks/:id — Get single task ──────────────────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, data: task });
  } catch (err) {
    if (err.name === "CastError")
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/tasks — Create task ─────────────────────────────────────────────
router.post("/", async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, tags } = req.body;

    if (!title || title.trim().length < 3) {
      return res.status(400).json({ success: false, message: "Title must be at least 3 characters" });
    }

    const task = await Task.create({ title: title.trim(), description, status, priority, dueDate, tags });
    res.status(201).json({ success: true, message: "Task created successfully", data: task });
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── PUT /api/tasks/:id — Update task ──────────────────────────────────────────
router.put("/:id", async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, tags } = req.body;

    if (title && title.trim().length < 3) {
      return res.status(400).json({ success: false, message: "Title must be at least 3 characters" });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title: title?.trim(), description, status, priority, dueDate, tags },
      { new: true, runValidators: true }
    );

    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, message: "Task updated successfully", data: task });
  } catch (err) {
    if (err.name === "CastError")
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── PATCH /api/tasks/:id/status — Quick status toggle ────────────────────────
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["todo", "in-progress", "completed"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }
    const task = await Task.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, message: "Status updated", data: task });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── DELETE /api/tasks/:id — Delete task ───────────────────────────────────────
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, message: "Task deleted successfully" });
  } catch (err) {
    if (err.name === "CastError")
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── DELETE /api/tasks — Delete all completed tasks ───────────────────────────
router.delete("/", async (req, res) => {
  try {
    const result = await Task.deleteMany({ status: "completed" });
    res.json({ success: true, message: `${result.deletedCount} completed tasks deleted` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
