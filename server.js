const express = require("express");
const app = express();
const PORT = 9000;

// ──────────────────────────────────────────────
//  MIDDLEWARE
// ──────────────────────────────────────────────
app.use(express.json());
app.use((req, res, next) => {
  console.log(
    `[${new Date().toISOString()}] Request received → ${req.method} ${req.url}`,
  );
  next();
});

// ──────────────────────────────────────────────
//  SAMPLE DATA
// ──────────────────────────────────────────────

const users = [
  { id: 1, name: "Ali", email: "ali@example.com", role: "admin" },
  { id: 2, name: "Ahmed", email: "ahmed@example.com", role: "user" },
  { id: 3, name: "Sara", email: "sara@example.com", role: "user" },
  { id: 4, name: "Zara", email: "zara@example.com", role: "editor" },
];

// ──────────────────────────────────────────────
//  TASK 4 – BASIC ROUTES
// ──────────────────────────────────────────────

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Backend Assignment 1",
    status: "Server is running ",
    version: "1.0.0",
  });
});

app.get("/about", (req, res) => {
  res.json({
    message: "About Us",
    description:
      "This is a Node.js + Express.js backend server built for Assignment 1.",
    technologies: ["Node.js", "Express.js", "REST API"],
  });
});

app.get("/contact", (req, res) => {
  res.json({
    message: "Contact Us",
    email: "jawadahamdofficial@gmail.com",
    phone: "+92-3129117567",
    address: "Peshawar, Pakistan",
  });
});

// ──────────────────────────────────────────────
//  TASK 5 – USERS API
// ──────────────────────────────────────────────

app.get("/users", (req, res) => {
  res.json(users);
});

// ──────────────────────────────────────────────
//  TASK 6 – ROUTE PARAMETERS  (:id)
// ──────────────────────────────────────────────

app.get("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      error: "User not found",
      requestedId: id,
    });
  }

  res.json(user);
});

// ──────────────────────────────────────────────
//  TASK 7 – QUERY PARAMETERS
// ──────────────────────────────────────────────

app.get("/search", (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({
      error: "Please provide a name query parameter. Example: /search?name=ali",
    });
  }

  const results = users.filter((u) =>
    u.name.toLowerCase().includes(name.toLowerCase()),
  );

  res.json({
    message: `Searching for ${name}`,
    resultsFound: results.length,
    results,
  });
});

// ──────────────────────────────────────────────
//  404 HANDLER  (must be LAST)
// ──────────────────────────────────────────────

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    hint: "Available routes: /, /about, /contact, /users, /users/:id, /search?name=",
  });
});

// ──────────────────────────────────────────────
//  TASK 3 – START SERVER ON PORT 5000
// ──────────────────────────────────────────────

app.listen(PORT, () => {
  console.log("─────────────────────────────────────────");
  console.log(`  Server running on http://localhost:${PORT}`);
  console.log("─────────────────────────────────────────");
  console.log("  Available Routes:");
  console.log("  GET  /");
  console.log("  GET  /about");
  console.log("  GET  /contact");
  console.log("  GET  /users");
  console.log("  GET  /users/:id");
  console.log("  GET  /search?name=ali");
  console.log("─────────────────────────────────────────");
});
