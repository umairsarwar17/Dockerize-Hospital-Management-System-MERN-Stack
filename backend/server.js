require("dotenv").config();

// HARDCODED MongoDB connection
console.log("Starting server with hardcoded MongoDB connection...");
const MONGO_URI_HARDCODED = "mongodb://mongo:27017/hmsdb";
console.log("MongoDB URI:", MONGO_URI_HARDCODED);

const express = require("express");
const bodyParser = require("body-parser");
const corsMiddleware = require("./middlewares/cors");
const errorHandlerMiddleware = require("./middlewares/errorHandler");
const mongoose = require("mongoose"); // Direct require mongoose
const authController = require("./controllers/authController");
const userController = require("./controllers/userController");
const doctorController = require("./controllers/doctorController");
const nurseController = require("./controllers/nurseController");
const appointmentController = require("./controllers/appointmentController");
const adminController = require("./controllers/adminController");
const limiter = require("./middlewares/rateLimiter");
const router = express.Router();
const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(corsMiddleware);

app.use("/auth",limiter, authController);
app.use("/user",limiter, userController);
app.use("/doctor",limiter, doctorController);
app.use("/nurse",limiter, nurseController);
app.use("/appointment",limiter, appointmentController);
app.use("/admin",limiter, adminController);
app.use(errorHandlerMiddleware);

// Custom connectToDatabase function
const connectToDatabase = async () => {
  try {
    console.log(`Connecting to MongoDB at: ${MONGO_URI_HARDCODED}`);
    await mongoose.connect(MONGO_URI_HARDCODED, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected successfully!");
    return true;
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    throw error;
  }
};

(async () => {
  try {
    await connectToDatabase();
    const port = process.env.PORT || 5000;
    const server = app.listen(port, () => {
      console.log(`🚀 Server running on port: ${port}`);
      console.log(`📊 Health check: http://localhost:${port}/health`);
    });
  } catch (error) {
    console.error("💥 Failed to start the server:", error.message);
    process.exit(1);
  }
})();
