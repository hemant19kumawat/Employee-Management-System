const express = require("express");
const connectDB = require("./config/database");
const employeeRouter = require("./routes/employeeRoutes");
const userRouter = require("./routes/userRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const app = express();

// Connect MongoDB
connectDB();

// CORS
const allowedOrigins = [
  "http://localhost:5173",
  "https://employee-management-system-me-f298.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("CORS not allowed"));
    },
    credentials: true,
  }),
);

// Middleware
app.use(cookieParser());
app.use(express.json());

// Dashboard API
app.use("/api/dashboard", dashboardRoutes);

// Employee APIs
app.use("/api/v1", employeeRouter);

// User APIs
app.use("/api/v2", userRouter);

// Test route
app.get("/", (req, res) => {
  res.send("The server is working fine");
});

// Start server
const PORT = process.env.PORT || process.env.port || 6060;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
