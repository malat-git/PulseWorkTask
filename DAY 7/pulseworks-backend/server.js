const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

// Import users router
const userRouter = require("./routes/users");

// Create Express application
const app = express();

// Port number
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

// Home route
app.get("/", (req, res) => {
    res.send("User Management Backend is Running!");
});

// Users API routes
app.use("/api/users", userRouter);

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
