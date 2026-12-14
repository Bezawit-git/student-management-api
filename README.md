
# Student Management REST API

A RESTful API built with Node.js and Express.js for managing student records. It supports CRUD operations, searching, filtering, input validation, and student statistics.

## Features

- Retrieve all students.
- Retrieve a student by ID.
- Add new students.
- Update student information.
- Partially update student information.
- Delete students.
- Search students by name and email.
- Filter students by course, status, and GPA.
- Calculate student statistics.
- Validate incoming student data.
- Log incoming HTTP requests.
- Handle errors centrally.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Git and GitHub
- PowerShell (API testing)

## Project Structure

```text
student-management-api/
├── controllers/
│   └── studentController.js
├── data/
│   └── students.js
├── middleware/
│   ├── errorHandler.js
│   ├── logger.js
│   └── validateStudent.js
├── routes/
│   └── students.js
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Bezawit-git/student-management-api.git
```

### 2. Navigate to the project folder

```bash
cd student-management-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The server runs at:

http://localhost:3000

## API Endpoints

Base URL: `http://localhost:3000/api/students`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all students |
| GET | `/:id` | Get student by ID |
| POST | `/` | Create a student |
| PUT | `/:id` | Update an entire student |
| PATCH | `/:id` | Partially update a student |
| DELETE | `/:id` | Delete a student |
| GET | `/stats` | Get student statistics |

## Search and Filtering

The API supports query parameters.

Examples:

```text
/api/students?name=amina
/api/students?email=example.com
/api/students?course=Computer Science
/api/students?status=Active
/api/students?gpa=3.7
/api/students?minGpa=3.0&maxGpa=4.0
```

## Example Student Object

```json
{
  "name": "Abebe Kebede",
  "email": "abebe@example.com",
  "age": 22,
  "course": "Computer Science",
  "gpa": 3.6,
  "status": "Active"
}
```

## Student Statistics

Endpoint:

```text
GET /api/students/stats
```

Example response:

```json
{
  "success": true,
  "data": {
    "totalStudents": 5,
    "averageGPA": 3.62,
    "studentsByCourse": {
      "Computer Science": 2,
      "Information Systems": 2,
      "Software Engineering": 1
    }
  }
}
```

## HTTP Status Codes

| Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid request |
| 404 | Student or route not found |
| 409 | Duplicate student email |
| 500 | Internal server error |

## Data Storage

This project currently uses an in-memory JavaScript array for student records.

**Note:** Student records are reset to the original sample data whenever the server restarts. A database can be integrated in a future version.

## Author

**Bezawit Fikire**

GitHub: https://github.com/Bezawit-git
