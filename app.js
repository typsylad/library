const express = require("express");
const cors = require("cors");
const path = require("path");
const { neon } = require("@neondatabase/serverless");

const sql = neon(process.env.DATABASE_URL);

const app = express();

// ---------- Middleware ----------
app.use(cors());
app.use(express.json());

// Serve the browser's automatic /favicon.ico request with our PNG icon so it
// never falls through to the 404 handler (which sets a restrictive CSP).
app.get("/favicon.ico", (req, res) => {
  res.sendFile(path.join(__dirname, "favicon.png"));
});

// Serve all static site files (HTML/CSS/JS/images). On Vercel these are
// bundled into the function via "includeFiles" in vercel.json.
app.use(express.static(path.join(__dirname)));

// ---------- Mappers (DB snake_case -> API camelCase) ----------
function mapBook(row) {
  return {
    id: row.id,
    title: row.title,
    author: row.author,
    isbn: row.isbn,
    category: row.category,
    available: row.available,
    cover: row.cover,
    year: row.year,
  };
}

function mapUser(row) {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    studentId: row.student_id,
    createdAt: row.created_at,
  };
}

function mapRental(row) {
  return {
    id: row.id,
    userId: row.user_id,
    bookId: row.book_id,
    title: row.title,
    author: row.author,
    cover: row.cover,
    rentedOn: row.rented_on,
    dueDate: row.due_date,
    returned: row.returned,
    returnedOn: row.returned_on,
  };
}

// Small async wrapper so thrown errors return a 500 instead of hanging
const wrap = (fn) => (req, res) => fn(req, res).catch((err) => {
  console.error("[v0] API error:", err);
  res.status(500).json({ error: "Internal server error" });
});

// ---------- BOOKS API ----------

app.get("/api/books", wrap(async (req, res) => {
  const rows = await sql`SELECT * FROM books ORDER BY id`;
  res.json(rows.map(mapBook));
}));

app.get("/api/books/available", wrap(async (req, res) => {
  const rows = await sql`SELECT * FROM books WHERE available = true ORDER BY id`;
  res.json(rows.map(mapBook));
}));

app.get("/api/books/:id", wrap(async (req, res) => {
  const id = parseInt(req.params.id);
  const rows = await sql`SELECT * FROM books WHERE id = ${id}`;
  if (rows.length === 0) return res.status(404).json({ error: "Book not found" });
  res.json(mapBook(rows[0]));
}));

app.put("/api/books/:id", wrap(async (req, res) => {
  const id = parseInt(req.params.id);
  const existing = await sql`SELECT * FROM books WHERE id = ${id}`;
  if (existing.length === 0) return res.status(404).json({ error: "Book not found" });

  const merged = { ...mapBook(existing[0]), ...req.body };
  const rows = await sql`
    UPDATE books
    SET title = ${merged.title},
        author = ${merged.author},
        isbn = ${merged.isbn},
        category = ${merged.category},
        available = ${merged.available},
        cover = ${merged.cover},
        year = ${merged.year}
    WHERE id = ${id}
    RETURNING *`;
  res.json(mapBook(rows[0]));
}));

// ---------- USERS API ----------

app.post("/api/users/signup", wrap(async (req, res) => {
  const { fullName, email, studentId, password } = req.body;

  if (!fullName || !email || !studentId || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const existing = await sql`SELECT id FROM users WHERE email = ${email}`;
  if (existing.length > 0) {
    return res.status(409).json({ error: "Email already registered" });
  }

  const rows = await sql`
    INSERT INTO users (full_name, email, student_id, password)
    VALUES (${fullName}, ${email}, ${studentId}, ${password})
    RETURNING *`;
  res.status(201).json(mapUser(rows[0]));
}));

app.post("/api/users/login", wrap(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const rows = await sql`
    SELECT * FROM users WHERE email = ${email} AND password = ${password}`;
  if (rows.length === 0) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  res.json(mapUser(rows[0]));
}));

// ---------- RENTALS API ----------

app.get("/api/rentals/:userId", wrap(async (req, res) => {
  const userId = parseInt(req.params.userId);
  const rows = await sql`
    SELECT * FROM rentals
    WHERE user_id = ${userId} AND returned = false
    ORDER BY id`;
  res.json(rows.map(mapRental));
}));

app.post("/api/rentals", wrap(async (req, res) => {
  const { userId, bookId, duration } = req.body;

  if (!userId || !bookId || !duration) {
    return res.status(400).json({ error: "userId, bookId, and duration are required" });
  }

  const bookRows = await sql`SELECT * FROM books WHERE id = ${bookId}`;
  if (bookRows.length === 0) return res.status(404).json({ error: "Book not found" });
  const book = bookRows[0];
  if (!book.available) return res.status(409).json({ error: "Book is not available" });

  // Mark book as unavailable
  await sql`UPDATE books SET available = false WHERE id = ${bookId}`;

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + Number(duration));

  const rows = await sql`
    INSERT INTO rentals (user_id, book_id, title, author, cover, due_date, returned)
    VALUES (${userId}, ${bookId}, ${book.title}, ${book.author}, ${book.cover}, ${dueDate.toISOString()}, false)
    RETURNING *`;
  res.status(201).json(mapRental(rows[0]));
}));

app.put("/api/rentals/:id/return", wrap(async (req, res) => {
  const id = parseInt(req.params.id);
  const rows = await sql`
    UPDATE rentals
    SET returned = true, returned_on = now()
    WHERE id = ${id}
    RETURNING *`;
  if (rows.length === 0) return res.status(404).json({ error: "Rental not found" });

  // Make the book available again
  await sql`UPDATE books SET available = true WHERE id = ${rows[0].book_id}`;

  res.json(mapRental(rows[0]));
}));

module.exports = app;
