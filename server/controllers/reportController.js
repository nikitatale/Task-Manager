
const { Parser } = require("json2csv");

const ExcelJS = require("exceljs");


const { Task, User } = require("../models");

async function buildRows(type) {
  if (type === "employee-wise") {
    const tasks = await Task.findAll({ include: [{ model: User, as: "assignedTo", attributes: ["fullName"] }] });

    const grouped = {};
    tasks.forEach((t) => {
      const key = t.assignedTo ? t.assignedTo.fullName : "Unassigned";
      if (!grouped[key]) grouped[key] = { employee: key, total: 0, completed: 0, pending: 0 };
      grouped[key].total += 1;
      if (t.status === "Completed") grouped[key].completed += 1;
      if (t.status === "Pending") grouped[key].pending += 1;
    });

    return Object.values(grouped);
  }

  const status = type === "completed" ? "Completed" : "Pending";
  const tasks = await Task.findAll({
    where: { status },
    include: [{ model: User, as: "assignedTo", attributes: ["fullName"] }]
  });

  return tasks.map((t) => ({
    title: t.title,
    priority: t.priority,
    status: t.status,
    startDate: t.startDate,
    dueDate: t.dueDate,
    assignedTo: t.assignedTo ? t.assignedTo.fullName : ""
  }));
}

async function getReport(req, res) {
  try {
    const { type = "pending", format = "csv" } = req.query;
    const rows = await buildRows(type);

    if (rows.length === 0) {
      return res.status(404).json({ message: "No data found for this report" });
    }

    if (format === "excel") {
      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet(type);

      sheet.columns = Object.keys(rows[0]).map((key) => ({ header: key, key }));
      rows.forEach((row) => sheet.addRow(row));

      res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      res.setHeader("Content-Disposition", `attachment; filename=${type}-report.xlsx`);

      await workbook.xlsx.write(res);
      return res.end();
    }

    const parser = new Parser();
    const csv = parser.parse(rows);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename=${type}-report.csv`);
    res.send(csv);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { getReport };
