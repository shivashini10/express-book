const express = require("express");
const Book = require("../models/Book");

const router = express.Router();

// Add Book
router.post("/", async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json(book);
});

// Get Books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Delete Book
router.delete("/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted" });
});

module.exports = router;
