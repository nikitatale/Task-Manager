

const bcrypt = require("bcryptjs");

const { Op } = require("sequelize");

const { User } = require("../models");

async function getEmployees(req, res) {
  try {
    const { search = "", sortBy = "fullName", order = "asc", page = 1, limit = 10 } = req.query;

    const where = { role: "employee" };
    if (search) {
      where[Op.or] = [
        { fullName: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { department: { [Op.like]: `%${search}%` } }
      ];
    }

    const offset = (Number(page) - 1) * Number(limit);

    const { rows, count } = await User.findAndCountAll({
      where,
      attributes: { exclude: ["password"] },
      order: [[sortBy, order === "desc" ? "DESC" : "ASC"]],
      offset,
      limit: Number(limit)
    });

    res.json({ employees: rows, total: count, page: Number(page), pages: Math.ceil(count / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function createEmployee(req, res) {
  try {
    const { fullName, email, password, department, designation } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    const existing = await User.findOne({ where: { email: email.toLowerCase() } });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const employee = await User.create({
      fullName,
      email: email.toLowerCase(),
      password: hashed,
      department,
      designation,
      role: "employee"
    });

    res.status(201).json({
      id: employee.id,
      fullName: employee.fullName,
      email: employee.email,
      department: employee.department,
      designation: employee.designation
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function updateEmployee(req, res) {
  try {
    const { fullName, email, department, designation } = req.body;

    const employee = await User.findOne({ where: { id: req.params.id, role: "employee" } });
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    if (email && email.toLowerCase() !== employee.email) {
      const existing = await User.findOne({ where: { email: email.toLowerCase() } });
      if (existing) {
        return res.status(400).json({ message: "Email already in use" });
      }
      employee.email = email.toLowerCase();
    }

    if (fullName) employee.fullName = fullName;
    if (department !== undefined) employee.department = department;
    if (designation !== undefined) employee.designation = designation;

    await employee.save();

    res.json({
      id: employee.id,
      fullName: employee.fullName,
      email: employee.email,
      department: employee.department,
      designation: employee.designation
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function deleteEmployee(req, res) {
  try {
    const employee = await User.findOne({ where: { id: req.params.id, role: "employee" } });
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    await employee.destroy();
    res.json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { getEmployees, createEmployee, updateEmployee, deleteEmployee };
