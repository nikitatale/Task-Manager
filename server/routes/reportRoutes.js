

const express = require("express");

const { protect, adminOnly } = require("../middleware/auth");

const { getReport } = require("../controllers/reportController");

const router = express.Router();

router.get("/", protect, adminOnly, getReport);

module.exports = router;
