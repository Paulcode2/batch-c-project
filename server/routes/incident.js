const express = require("express");
const router = express.Router();

const {
  reportIncident,
  getIncidents,
} = require("../controllers/incidentController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, reportIncident);
router.get("/", authMiddleware, getIncidents);

module.exports = router;
