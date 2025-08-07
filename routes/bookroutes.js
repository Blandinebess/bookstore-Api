import express from 'express';
import validateBook from "../middleware/validateBook.js";
import authenticate from '../middleware/authentication.js';
const router = express.Router();

let books = [
  { id: 1, title: "The Hobbit: Revised", author: "J.R.R. Tolkien", genre: "Fantasy", price: 18.99 }
];
let idCounter = 2;

// GET all books
router.get('/books', (req, res) => {
  res.status(200).json(books);
});

// POST a new book
router.post('/books', (req, res) => {
  const { title, author, genre, price } = req.body;
  if (!title || !author || !genre || typeof price !== 'number') {
    return res.status(400).json({ message: 'Invalid book data' });
  }

  const newBook = {
    id: idCounter++,
    title,
    author,
    genre,
    price
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// GET a single book by ID
router.get('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.status(200).json(book);
});

// PUT (update) a book by ID
router.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  const { title, author, genre, price } = req.body;
  if (!title || !author || !genre || typeof price !== 'number') {
    return res.status(400).json({ message: 'Invalid book data' });
  }

  books[bookIndex] = {
    id: bookId,
    title,
    author,
    genre,
    price
  };

  res.status(200).json(books[bookIndex]);
});

// DELETE a book by ID
router.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  const removedBook = books.splice(bookIndex, 1);
  res.status(200).json({ message: 'Book deleted', book: removedBook[0] });
});
// POST a new book (with validation)
router.post('/books', validateBook, (req, res) => {
  const { title, author, genre, price } = req.body;

  const newBook = {
    id: idCounter++,
    title,
    author,
    genre,
    price
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT (update) a book by ID (with validation)
router.put('/books/:id', validateBook, (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  const { title, author, genre, price } = req.body;

  books[bookIndex] = {
    id: bookId,
    title,
    author,
    genre,
    price
  };

  res.status(200).json(books[bookIndex]);
});

export default router;