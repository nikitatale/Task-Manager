

const User = require("./User");

const Task = require("./Task");

const Notification = require("./Notification");

Task.belongsTo(User, { as: "assignedTo", foreignKey: "assignedToId" });

Task.belongsTo(User, { as: "createdBy", foreignKey: "createdById" });

User.hasMany(Task, { as: "tasks", foreignKey: "assignedToId" });

Notification.belongsTo(User, { as: "user", foreignKey: "userId" });
User.hasMany(Notification, { as: "notifications", foreignKey: "userId" });

module.exports = { User, Task, Notification };
