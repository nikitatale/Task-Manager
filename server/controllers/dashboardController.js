const { Op } = require("sequelize");


const { User, Task } = require("../models");

async function getDashboard(req, res) {
  try {
    if (req.user.role === "admin") {
      const [totalEmployees, totalTasks, completedTasks, pendingTasks] = await Promise.all([
        User.count({ where: { role: "employee" } }),
        Task.count(),
        Task.count({ where: { status: "Completed" } }),
        Task.count({ where: { status: "Pending" } })
      ]);

      return res.json({ totalEmployees, totalTasks, completedTasks, pendingTasks });
    }

    const now = new Date();

    const [myTasks, completed, pending, overdue] = await Promise.all([
      Task.count({ where: { assignedToId: req.user.id } }),
      Task.count({ where: { assignedToId: req.user.id, status: "Completed" } }),
      Task.count({ where: { assignedToId: req.user.id, status: "Pending" } }),
      Task.count({
        where: { assignedToId: req.user.id, status: { [Op.ne]: "Completed" }, dueDate: { [Op.lt]: now } }
      })
    ]);

    res.json({ myTasks, completed, pending, overdue });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { getDashboard };
