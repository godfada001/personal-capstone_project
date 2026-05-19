import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

// ROUTES
import userRoutes from "./routes/userRoute.js";
import jobRoutes from "./routes/jobRoute.js";
import proposalRoutes from "./routes/proposalRoute.js";
import paymentRoutes from "./routes/paymentRoute.js";
import { swaggerUi, swaggerSpec } from "./config/swagger.js";

// CONFIG
import connectDB from "./config/dbConfig.js";

dotenv.config();

// CONNECT DATABASE
connectDB();

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ROUTES
app.use("/api/users", userRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/proposals", proposalRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// HEALTH CHECK ROUTE
app.get("/", (req, res) => {
  res.send("Upwork Clone API is running...");
});

// ERROR HANDLER (basic fallback)
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

// SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});