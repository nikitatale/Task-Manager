

const express = require("express");

const { protect, adminOnly } = require("../middleware/auth");

const upload = require("../middleware/upload");

const { getTasks, getTaskById, createTask, updateTask, deleteTask } = require("../controllers/taskController");

const router = express.Router();

router.use(protect);

router.get("/", getTasks);

router.get("/:id", getTaskById);

router.post("/", adminOnly, upload.single("attachment"), createTask);

router.put("/:id", upload.single("attachment"), updateTask);

router.delete("/:id", adminOnly, deleteTask);

module.exports = router;
