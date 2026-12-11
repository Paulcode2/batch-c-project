require("dotenv").config();
const cors = require("cors");
const express = require("express");
const connectDB = require("./config/db");
const authRoute = require("./routes/authRoute");
const incidentRoutes = require("./routes/incident");
const app = express();
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Routes
app.use("/api/auth", authRoute);
app.use("/api/incidents", incidentRoutes);
const port = process.env.port;
app.listen(port, () => {
  console.log(`Servr running on port ${port}`);
});
