
const { Task, User } = require("../models");


const createNotification = require("../utils/createNotification");

const includeUsers = [
  { model: User, as: "assignedTo", attributes: ["id", "fullName", "email", "department"] },
  { model: User, as: "createdBy", attributes: ["id", "fullName", "email"] }
];

async function getTasks(req, res) {
  try {
    const where = {};

    if (req.user.role === "employee") {
      where.assignedToId = req.user.id;
    }

    if (req.query.status) where.status = req.query.status;
    if (req.query.priority) where.priority = req.query.priority;
    if (req.query.assignedTo && req.user.role === "admin") where.assignedToId = req.query.assignedTo;

    const tasks = await Task.findAll({ where, include: includeUsers, order: [["createdAt", "DESC"]] });

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function getTaskById(req, res) {
  try {
    const task = await Task.findByPk(req.params.id, { include: includeUsers });

    if (!task) return res.status(404).json({ message: "Task not found" });

    if (req.user.role === "employee" && task.assignedToId !== req.user.id) {
      return res.status(403).json({ message: "Not allowed to view this task" });
    }

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function createTask(req, res) {
  try {
    const { title, description, priority, status, startDate, dueDate, assignedTo } = req.body;

    if (!title || !startDate || !dueDate || !assignedTo) {
      return res.status(400).json({ message: "Title, start date, due date and assigned employee are required" });
    }

    if (new Date(dueDate) < new Date(startDate)) {
      return res.status(400).json({ message: "Due date cannot be earlier than start date" });
    }

    const task = await Task.create({
      title,
      description,
      priority,
      status,
      startDate,
      dueDate,
      assignedToId: assignedTo,
      createdById: req.user.id,
      attachment: req.file ? req.file.filename : ""
    });

    await createNotification(assignedTo, `New task assigned: ${title}`, "assigned");

    const full = await Task.findByPk(task.id, { include: includeUsers });
    res.status(201).json(full);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function updateTask(req, res) {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    if (req.user.role === "employee" && task.assignedToId !== req.user.id) {
      return res.status(403).json({ message: "Not allowed to edit this task" });
    }

    if (task.status === "Completed") {
      return res.status(400).json({ message: "Completed tasks cannot be edited" });
    }

    const { title, description, priority, status, startDate, dueDate, assignedTo } = req.body;

    const newStart = startDate || task.startDate;
    const newDue = dueDate || task.dueDate;

    if (new Date(newDue) < new Date(newStart)) {
      return res.status(400).json({ message: "Due date cannot be earlier than start date" });
    }

    if (title) task.title = title;
    if (description !== undefined) task.description = description;
    if (priority) task.priority = priority;
    if (startDate) task.startDate = startDate;
    if (dueDate) task.dueDate = dueDate;
    if (assignedTo && req.user.role === "admin") task.assignedToId = assignedTo;
    if (req.file) task.attachment = req.file.filename;

    const wasCompleted = task.status === "Completed";
    if (status) task.status = status;

    await task.save();

    if (!wasCompleted && task.status === "Completed") {
      await createNotification(task.createdById, `Task marked as completed: ${task.title}`, "completed");
    }

    const full = await Task.findByPk(task.id, { include: includeUsers });
    res.json(full);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function deleteTask(req, res) {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    await task.destroy();
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };
