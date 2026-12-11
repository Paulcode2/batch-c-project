const Incident = require("../model/incident");

// Create
const reportIncident = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        msg: "Title and description are required.",
      });
    }
    const incident = await Incident.create({
      title,
      description,
      reportedBy: req.user.id,
    });
    res.status(201).json({
      msg: "Incident reported successfully",
      incident,
    });
  } catch (error) {
    res.status(500).json({
      msg: error.messages,
    });
  }
};

// Get ALL
const getIncidents = async (req, res) => {
  const incidents = await Incident.find().populate(
    "reportedBy",
    "username email",
  );

  res.json(incidents);
};

module.exports = {
  reportIncident,
  getIncidents,
};
