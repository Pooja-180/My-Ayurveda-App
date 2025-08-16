import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import userRoute from "./routes/user.route.js";

dotenv.config();
const app = express();

// ✅ Correct CORS configuration
app.use(cors({
  origin: "http://localhost:5173", // Allow only your frontend
  credentials: true, // Required for cookies and authentication headers
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE", // Allowed HTTP methods
  allowedHeaders: "Content-Type, Authorization", // Allowed headers
}));

app.use(bodyParser.json());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// ✅ Use Routes
app.use("/api/auth", userRoute);

// ✅ Resolve Port Conflict
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
