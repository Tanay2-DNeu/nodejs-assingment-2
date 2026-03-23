import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
// import userRoutes from "./routes/userRoutes";
// import studentRoutes from "./routes/studentRoutes";

const app = express();

const __dirname = fs;
app.use(cors);
app.use(express.json());
app.use(express.static("public"));

app.use("/api/data/users", express.static(path.join(__dirname, "public")));

// app.use("/api/users", userRoutes);
// app.use("/api/students", studentRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
