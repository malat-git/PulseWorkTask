
const express = require("express");

const router = express.Router();

// Temporary users array
let users = [];

// GET - Fetch all users
router.get("/", (req, res) => {
    res.status(200).json(users);
});

// POST - Create a new user
router.post("/", (req, res) => {

    const { name, email, age, role } = req.body;

    // Create new user
    const newUser = {
        id: users.length + 1,
        name,
        email,
        age: Number(age),
        role
    };

    // Add user to array
    users.push(newUser);

    res.status(201).json({
        message: "User created successfully",
        user: newUser
    });
});

// DELETE - Delete user by ID
router.delete("/:id", (req, res) => {

    const id = Number(req.params.id);

    const userIndex = users.findIndex(user => user.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users.splice(userIndex, 1);

    res.status(200).json({
        message: "User deleted successfully"
    });
});

// Export router
module.exports = router;
