const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// ---------- Middleware ----------
app.use(cors());
app.use(express.json());
// Serve static files so pages can be loaded in the browser
app.use(express.static(path.join(__dirname)));

// ---------- Helpers ----------
const DATA_DIR = path.join(__dirname, "data");

function readJSON(file) {
  const raw = fs.readFileSync(path.join(DATA_DIR, file), "utf8");
  return JSON.parse(raw);
}

function writeJSON(file, data) {
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2), "utf8");
}

// ---------- BOOKS API ----------

// GET /api/books — list all books
app.get("/api/books", (req, res) => {
  const books = readJSON("books.json");
  res.json(books);
});

// GET /api/books/available — list only available books
app.get("/api/books/available", (req, res) => {
  const books = readJSON("books.json");
  res.json(books.filter((b) => b.available));
});

// GET /api/books/:id — get a single book
app.get("/api/books/:id", (req, res) => {
  const books = readJSON("books.json");
  const book = books.find((b) => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

// PUT /api/books/:id — update a book (used for rental changes)
app.put("/api/books/:id", (req, res) => {
  const books = readJSON("books.json");
  const idx = books.findIndex((b) => b.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Book not found" });

  books[idx] = { ...books[idx], ...req.body };
  writeJSON("books.json", books);
  res.json(books[idx]);
});

// ---------- USERS API ----------

// POST /api/users/signup — create a new user
app.post("/api/users/signup", (req, res) => {
  const { fullName, email, studentId, password } = req.body;

  if (!fullName || !email || !studentId || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const users = readJSON("users.json");

  // Check for duplicate email
  if (users.find((u) => u.email === email)) {
    return res.status(409).json({ error: "Email already registered" });
  }

  const newUser = {
    id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    fullName,
    email,
    studentId,
    password, // plain-text for demo only
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  writeJSON("users.json", users);

  // Return user without password
  const { password: _, ...safeUser } = newUser;
  res.status(201).json(safeUser);
});

// POST /api/users/login — authenticate a user
app.post("/api/users/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const users = readJSON("users.json");
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const { password: _, ...safeUser } = user;
  res.json(safeUser);
});

// ---------- RENTALS API ----------

// GET /api/rentals/:userId — get all rentals for a user
app.get("/api/rentals/:userId", (req, res) => {
  const rentals = readJSON("rentals.json");
  const userRentals = rentals.filter(
    (r) => r.userId === parseInt(req.params.userId) && !r.returned
  );
  res.json(userRentals);
});

// POST /api/rentals — create a new rental
app.post("/api/rentals", (req, res) => {
  const { userId, bookId, duration } = req.body;

  if (!userId || !bookId || !duration) {
    return res.status(400).json({ error: "userId, bookId, and duration are required" });
  }

  const books = readJSON("books.json");
  const book = books.find((b) => b.id === bookId);

  if (!book) return res.status(404).json({ error: "Book not found" });
  if (!book.available) return res.status(409).json({ error: "Book is not available" });

  // Mark book as unavailable
  book.available = false;
  writeJSON("books.json", books);

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + duration);

  const rentals = readJSON("rentals.json");
  const rental = {
    id: rentals.length > 0 ? Math.max(...rentals.map((r) => r.id)) + 1 : 1,
    userId,
    bookId,
    title: book.title,
    author: book.author,
    cover: book.cover,
    rentedOn: new Date().toISOString(),
    dueDate: dueDate.toISOString(),
    returned: false,
  };

  rentals.push(rental);
  writeJSON("rentals.json", rentals);
  res.status(201).json(rental);
});

// PUT /api/rentals/:id/return — mark a rental as returned
app.put("/api/rentals/:id/return", (req, res) => {
  const rentals = readJSON("rentals.json");
  const idx = rentals.findIndex((r) => r.id === parseInt(req.params.id));

  if (idx === -1) return res.status(404).json({ error: "Rental not found" });

  rentals[idx].returned = true;
  rentals[idx].returnedOn = new Date().toISOString();
  writeJSON("rentals.json", rentals);

  // Make the book available again
  const books = readJSON("books.json");
  const bookIdx = books.findIndex((b) => b.id === rentals[idx].bookId);
  if (bookIdx !== -1) {
    books[bookIdx].available = true;
    writeJSON("books.json", books);
  }

  res.json(rentals[idx]);
});

// ---------- Start server ----------
app.listen(PORT, () => {
  console.log(`✅ VFU Library server running at http://localhost:${PORT}`);
  console.log(`📚  ${readJSON("books.json").length} books loaded`);
  console.log(`👤  ${readJSON("users.json").length} users registered`);
  console.log(`📖  ${readJSON("rentals.json").length} rentals on record`);
});