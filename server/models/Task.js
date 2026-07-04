

const { DataTypes } = require("sequelize");


const sequelize = require("../config/db");

const Task = sequelize.define("Task", {

  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, defaultValue: "" },
  priority: { type: DataTypes.ENUM("Low", "Medium", "High"), defaultValue: "Medium" },
  status: { type: DataTypes.ENUM("Pending", "In Progress", "Completed"), defaultValue: "Pending" },
  startDate: { type: DataTypes.DATEONLY, allowNull: false },
  dueDate: { type: DataTypes.DATEONLY, allowNull: false },
  attachment: { type: DataTypes.STRING, defaultValue: "" }
});

module.exports = Task;
