import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import sequelize from "./config/database";
import authRoutes from "./routes/authRoutes";
import taskRoutes from "./routes/taskRoutes";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 4444;

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  try {
    await sequelize.sync();
    console.log("Database synced");

    await sequelize.query("PRAGMA foreign_keys = ON");
  } catch (err) {
    console.error("Error syncing database:", err);
  }
});
