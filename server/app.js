require("dotenv").config();
const cors = require("cors");
const express = require("express");
const connectDB = require("./config/db");
const authRoute = require("./routes/authRoute");
const incidentRoutes = require("./routes/incident");
const app = express();

const allowedOrigins = [
  "http://127.0.0.1:5500",
  "http://localhost:5500",
  // Add your deployed frontend URL here
];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

// Database connection
connectDB();

// Routes
app.use("/api/auth", authRoute);
app.use("/api/incidents", incidentRoutes);

app.get("/", (req, res) => {
  res.send("Incident reporting API");
});
const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Servr running on port ${port}`);
});
