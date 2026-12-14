
const express = require("express");
const validateStudent = require("../middleware/validateStudent");

const router = express.Router();

const {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent,
    getStudentStatistics
} = require("../controllers/studentController");

// GET all students
router.get("/", getAllStudents);

// GET student statistics
router.get("/stats", getStudentStatistics);

// GET one student by ID
router.get("/:id", getStudentById);

// POST create student
router.post("/", validateStudent, createStudent);

// PUT update entire student
router.put("/:id", validateStudent, updateStudent);

// PATCH update selected fields
router.patch("/:id", validateStudent, patchStudent);

// DELETE student
router.delete("/:id", deleteStudent);

module.exports = router;
