import express from "express";

const router = express.Router();

const students = [
    { id: 1, name: "Mala", department: "AI&DS" },
    { id: 2, name: "Priya", department: "CSE" },
    { id: 3, name: "Sri", department: "IT" }
];


router.get("/", (req, res) => {
    res.status(200).json(students);
});

router.get("/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);

});

router.post("/", (req, res) => {

    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        department: req.body.department
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });

});

router.put("/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.department = req.body.department;

    res.status(200).json({
        message: "Student updated successfully",
        student: student
    });

router.delete("/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });

});
});
export default router;