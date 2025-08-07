import express from "express";
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [];
let idCounter = 1;

// GET all books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// GET one book by ID
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.status(200).json(book);
});

// POST a new book
app.post("/books", (req, res) => {
  const { title, author, genre, price } = req.body;
  if (!title || !author || !genre || typeof price !== "number") {
    return res.status(400).json({ message: "Invalid book data" });
  }
  const newBook = {
    id: idCounter++,
    title,
    author,
    genre,
    price,
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT update book by ID
app.put("/books/:id", (req, res) => {
  const { title, author, genre, price } = req.body;
  const book = books.find((b) => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });

  book.title = title || book.title;
  book.author = author || book.author;
  book.genre = genre || book.genre;
  book.price = typeof price === "number" ? price : book.price;

  res.status(200).json(book);
});

// DELETE book by ID
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Book not found" });
  const removed = books.splice(index, 1);
  res.status(200).json({ message: "Book deleted", book: removed[0] });
});

app.listen(PORT, () => {
  console.log(`📚 Bookstore API running on port ${PORT}`);
});
