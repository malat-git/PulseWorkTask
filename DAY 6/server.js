import express from "express";
import cors from "cors";
import helmet from "helmet";
import studentRouter from "./routes/students.js";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

// Student routes
app.use("/students", studentRouter);

// Home route
app.get("/", (req, res) => {
    res.send("Student Management System API is running!");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});