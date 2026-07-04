
require("dotenv").config();

const bcrypt = require("bcryptjs");

const sequelize = require("./config/db");

const { User } = require("./models");

async function seed() {

  await sequelize.authenticate();

  await sequelize.sync();

  const existing = await User.findOne({ where: { email: "admin@example.com" } });

  if (existing) {

    console.log("admin already exists");

    return process.exit(0);
  }

  const hashed = await bcrypt.hash("Admin123", 10);

  await User.create({
    fullName: "Admin User",
    email: "admin@example.com",
    password: hashed,
    role: "admin"
  });


  console.log("admin created: admin@example.com / Admin123");

  process.exit(0);
}

seed().catch((err) => {

  console.error(err);

  process.exit(1);
});
