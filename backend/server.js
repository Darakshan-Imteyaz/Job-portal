require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

let connection = null;

function connectToDatabase() {
  if (!connection) {
    connection = mongoose.connect(process.env.MONGO_URI).catch(function (error) {
      connection = null;
      throw error;
    });
  }
  return connection;
}

app.get("/", function (req, res) {
  res.send("Job Portal API is running");
});

app.use(async function (req, res, next) {
  try {
    await connectToDatabase();
    next();
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
    res.status(500).json({ message: "Database connection failed" });
  }
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));

const PORT = process.env.PORT || 5001;

async function startServer() {
  try {
    await connectToDatabase();
    console.log("MongoDB connected");

    app.listen(PORT, function () {
      console.log("Server running on port " + PORT);
    });
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = app;
