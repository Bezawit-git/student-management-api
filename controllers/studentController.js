
const students = require("../data/students");

// Reusable validation function
const validateStudentData = (data, isPartial = false) => {
    const { name, email, age, course, gpa, status } = data;

    // Required fields for POST and PUT
    if (!isPartial) {
        if (
            !name || !email || age === undefined ||
            !course || gpa === undefined || !status
        ) {
            return "All student fields are required";
        }
    }

    // Validate name
    if (name !== undefined) {
        if (typeof name !== "string" || !name.trim()) {
            return "Name must be valid text";
        }
    }

    // Validate email
    if (email !== undefined) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            typeof email !== "string" ||
            !emailPattern.test(email.trim())
        ) {
            return "Please provide a valid email address";
        }
    }

    // Validate age
    if (age !== undefined) {
        if (!Number.isInteger(age) || age < 16 || age > 100) {
            return "Age must be an integer between 16 and 100";
        }
    }

    // Validate course
    if (course !== undefined) {
        if (typeof course !== "string" || !course.trim()) {
            return "Course must be valid text";
        }
    }

    // Validate GPA
    if (gpa !== undefined) {
        if (
            typeof gpa !== "number" ||
            !Number.isFinite(gpa) ||
            gpa < 0 ||
            gpa > 4
        ) {
            return "GPA must be a number between 0 and 4";
        }
    }

    // Validate status
    if (status !== undefined) {
        if (!["Active", "Inactive"].includes(status)) {
            return "Status must be Active or Inactive";
        }
    }

    return null;
};

// GET all students

const getAllStudents = (req, res) => {
    let filteredStudents = [...students];

    const { name, email, course, status, gpa, minGpa, maxGpa } = req.query;

    // Search by name
    if (name) {
        filteredStudents = filteredStudents.filter(student =>
            student.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    // Search by email
    if (email) {
        filteredStudents = filteredStudents.filter(student =>
            student.email.toLowerCase().includes(email.toLowerCase())
        );
    }

    // Filter by course
    if (course) {
        filteredStudents = filteredStudents.filter(student =>
            student.course.toLowerCase().includes(course.toLowerCase())
        );
    }

    // Filter by status
    if (status) {
        filteredStudents = filteredStudents.filter(student =>
            student.status.toLowerCase() === status.toLowerCase()
        );
    }

    // Filter by exact GPA
    if (gpa !== undefined) {
        filteredStudents = filteredStudents.filter(student =>
            student.gpa === Number(gpa)
        );
    }

    // Filter by minimum GPA
    if (minGpa !== undefined) {
        filteredStudents = filteredStudents.filter(student =>
            student.gpa >= Number(minGpa)
        );
    }

    // Filter by maximum GPA
    if (maxGpa !== undefined) {
        filteredStudents = filteredStudents.filter(student =>
            student.gpa <= Number(maxGpa)
        );
    }

    res.status(200).json({
        success: true,
        count: filteredStudents.length,
        data: filteredStudents
    });
};


// GET student by ID
const getStudentById = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid student ID"
        });
    }

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    res.status(200).json({
        success: true,
        data: student
    });
};

// POST create student
const createStudent = (req, res) => {
    const error = validateStudentData(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error
        });
    }

    const { name, email, age, course, gpa, status } = req.body;

    // Check duplicate email
    const existingStudent = students.find(
        student =>
            student.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (existingStudent) {
        return res.status(409).json({
            success: false,
            message: "A student with this email already exists"
        });
    }

    // Generate unique ID
    const newId = students.length > 0
        ? Math.max(...students.map(student => student.id)) + 1
        : 1;

    const newStudent = {
        id: newId,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        age,
        course: course.trim(),
        gpa,
        status
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: "Student created successfully",
        data: newStudent
    });
};

// PUT update entire student
const updateStudent = (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    const error = validateStudentData(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error
        });
    }

    const { name, email, age, course, gpa, status } = req.body;

    // Check duplicate email, excluding current student
    const existingStudent = students.find(
        s =>
            s.email.toLowerCase() === email.trim().toLowerCase() &&
            s.id !== id
    );

    if (existingStudent) {
        return res.status(409).json({
            success: false,
            message: "A student with this email already exists"
        });
    }

    // Replace all student information
    Object.assign(student, {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        age,
        course: course.trim(),
        gpa,
        status
    });

    res.status(200).json({
        success: true,
        message: "Student updated successfully",
        data: student
    });
};

// PATCH update selected student fields
const patchStudent = (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    // Prevent empty updates
    if (
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body) ||
        Object.keys(req.body).length === 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide at least one field to update"
        });
    }

    // Only allow these fields to be updated
    const allowedFields = [
        "name",
        "email",
        "age",
        "course",
        "gpa",
        "status"
    ];

    const invalidFields = Object.keys(req.body).filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: `Invalid fields: ${invalidFields.join(", ")}`
        });
    }

    const error = validateStudentData(req.body, true);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error
        });
    }

    // Check duplicate email if email is being updated
    if (req.body.email !== undefined) {
        const existingStudent = students.find(
            s =>
                s.email.toLowerCase() === req.body.email.trim().toLowerCase() &&
                s.id !== id
        );

        if (existingStudent) {
            return res.status(409).json({
                success: false,
                message: "A student with this email already exists"
            });
        }
    }

    // Prepare updated values
    const updatedFields = { ...req.body };

    if (updatedFields.name !== undefined) {
        updatedFields.name = updatedFields.name.trim();
    }

    if (updatedFields.email !== undefined) {
        updatedFields.email = updatedFields.email.trim().toLowerCase();
    }

    if (updatedFields.course !== undefined) {
        updatedFields.course = updatedFields.course.trim();
    }

    // Update only provided fields
    Object.assign(student, updatedFields);

    res.status(200).json({
        success: true,
        message: "Student partially updated successfully",
        data: student
    });
};

// DELETE student
const deleteStudent = (req, res) => {
    const id = Number(req.params.id);

    const studentIndex = students.findIndex(
        student => student.id === id
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1)[0];

    res.status(200).json({
        success: true,
        message: "Student deleted successfully",
        data: deletedStudent
    });
};


// GET student statistics
const getStudentStatistics = (req, res) => {

    // Total students
    const totalStudents = students.length;

    // Calculate average GPA
    const totalGPA = students.reduce(
        (sum, student) => sum + student.gpa,
        0
    );

    const averageGPA = totalStudents > 0
        ? Number((totalGPA / totalStudents).toFixed(2))
        : 0;

    // Count students by course
    const studentsByCourse = {};

    students.forEach(student => {
        if (!studentsByCourse[student.course]) {
            studentsByCourse[student.course] = 0;
        }

        studentsByCourse[student.course]++;
    });

    res.status(200).json({
        success: true,
        data: {
            totalStudents,
            averageGPA,
            studentsByCourse
        }
    });
};


// Export controller functions
module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent,
    getStudentStatistics
};
