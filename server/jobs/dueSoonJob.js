

const { Op } = require("sequelize");

const { Task, Notification } = require("../models");


const createNotification = require("../utils/createNotification");

async function checkDueSoonTasks() {
  const now = new Date();
  const oneDayLater = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  const tasks = await Task.findAll({
    where: {
      status: { [Op.ne]: "Completed" },
      dueDate: { [Op.gte]: now, [Op.lte]: oneDayLater }
    }
  });

  for (const task of tasks) {
    const alreadyNotified = await Notification.findOne({
      where: {
        userId: task.assignedToId,
        type: "due_soon",
        message: `Task due soon: ${task.title}`
      }
    });

    if (!alreadyNotified) {
      await createNotification(task.assignedToId, `Task due soon: ${task.title}`, "due_soon");
    }
  }
}

module.exports = checkDueSoonTasks;
