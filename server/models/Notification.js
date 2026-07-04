
const { DataTypes } = require("sequelize");


const sequelize = require("../config/db");

const Notification = sequelize.define("Notification", {
  message: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.ENUM("assigned", "due_soon", "completed"), allowNull: false },
  isRead: { type: DataTypes.BOOLEAN, defaultValue: false }
});

module.exports = Notification;
