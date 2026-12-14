
const validateStudent = (req, res, next) => {
    const body = req.body;

    // Check whether the request body is a valid object
    if (
        !body ||
        typeof body !== "object" ||
        Array.isArray(body)
    ) {
        return res.status(400).json({
            success: false,
            message: "Request body must be a valid JSON object"
        });
    }

    // PATCH allows partial updates, but not an empty body
    if (req.method === "PATCH") {
        if (Object.keys(body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide at least one field to update"
            });
        }
    }

    // POST and PUT require all student fields
    if (req.method === "POST" || req.method === "PUT") {
        const requiredFields = [
            "name",
            "email",
            "age",
            "course",
            "gpa",
            "status"
        ];

        const missingFields = requiredFields.filter(
            field => body[field] === undefined
        );

        if (missingFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields",
                missingFields
            });
        }
    }

    next();
};

module.exports = validateStudent;
