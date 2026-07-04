

require("dotenv").config();

const express = require("express");

const cors = require("cors");

const path = require("path");

const sequelize = require("./config/db");

require("./models");

const authRoutes = require("./routes/authRoutes");

const employeeRoutes = require("./routes/employeeRoutes");

const taskRoutes = require("./routes/taskRoutes");

const dashboardRoutes = require("./routes/dashboardRoutes");

const notificationRoutes = require("./routes/notificationRoutes");

const reportRoutes = require("./routes/reportRoutes");

const checkDueSoonTasks = require("./jobs/dueSoonJob");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api", authRoutes);

app.use("/api/employees", employeeRoutes);

app.use("/api/tasks", taskRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/notifications", notificationRoutes);

app.use("/api/reports", reportRoutes);

app.use((err, req, res, next) => {

  res.status(500).json({ message: err.message || "Something went wrong" });
});

const PORT = process.env.PORT || 5000;

sequelize
  .authenticate()
  .then(() => sequelize.sync())
  .then(() => {
    console.log("connected to mysql");
    app.listen(PORT, () => console.log(`server running on port ${PORT}`));

    setInterval(checkDueSoonTasks, 60 * 60 * 1000);
    checkDueSoonTasks();
  })
  .catch((err) => console.error("database connection error:", err));
