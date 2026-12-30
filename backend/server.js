const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Allow cross-origin requests from the frontend origin (e.g. VS Code Live Server)
app.use(
  cors({
    origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

const students = [
  { id: 1, name: "Rahul", course: "MERN", status: "Active" },
  { id: 2, name: "Priya", course: "Java", status: "Active" },
  { id: 3, name: "Aman", course: "MERN", status: "Inactive" },
  { id: 4, name: "Sneha", course: "Python", status: "Active" },
];

app.get("/", (req, res) => {
  res.json({ message: "Student Management API is running" });
});

app.get("/api/students", (req, res) => {
  res.status(200).json(students);
});

app.get("/api/students/active", (req, res) => {
  const activeStudents = students.filter((s) => s.status === "Active");
  res.status(200).json(activeStudents);
});

app.get("/api/students/inactive", (req, res) => {
  const inactiveStudents = students.filter((s) => s.status === "Inactive");
  res.status(200).json(inactiveStudents);
});

app.get("/api/students/count", (req, res) => {
  res.status(200).json({ total: students.length });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
