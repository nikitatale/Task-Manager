
const bcrypt = require("bcryptjs");

const { User } = require("../models");

const generateToken = require("../utils/generateToken");

function isValidPassword(password) {

  if (password.length < 8) return false;

  if (!/[a-z]/.test(password)) return false;

  if (!/[A-Z]/.test(password)) return false;

  if (!/[0-9]/.test(password)) return false;

  return true;
}

async function register(req, res) {
 
  try {
 
    const { fullName, email, password, confirmPassword, role } = req.body;

 
    if (!fullName || !email || !password || !confirmPassword) {
 
      return res.status(400).json({ message: "All fields are required" });
    }

 
    if (password !== confirmPassword) {
 
      return res.status(400).json({ message: "Passwords do not match" });
    }

 
    if (!isValidPassword(password)) {
 
      return res.status(400).json({
 
        message: "Password must be at least 8 characters and include uppercase, lowercase and a number"
      });
    }

    const existing = await User.findOne({ where: { email: email.toLowerCase() } });
 
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
 
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email: email.toLowerCase(),
      password: hashed,
      role: role === "admin" ? "admin" : "employee"
    });

    const token = generateToken(user.id, false);

    res.status(201).json({
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    });
  } 
  
  catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function login(req, res) {
  
  try {
    const { email, password, rememberMe } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ where: { email: email.toLowerCase() } });
  
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const match = await bcrypt.compare(password, user.password);
  
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = generateToken(user.id, rememberMe);

    res.json({
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { register, login };
