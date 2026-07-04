

const { DataTypes } = require("sequelize");


const sequelize = require("../config/db");

const User = sequelize.define("User", {
  fullName: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM("admin", "employee"), defaultValue: "employee" },
  department: { type: DataTypes.STRING, defaultValue: "" },
  designation: { type: DataTypes.STRING, defaultValue: "" }
});

module.exports = User;
