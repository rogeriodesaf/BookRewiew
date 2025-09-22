const express = require("express");
const router = express.Router();
const books = require("../data/books");
const auth = require("../middleware/auth");

router.get("/", (req, res) => {
  res.json(books);
});

router.get("/:isbn", (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: "Livro não encontrado" });
  res.json(book);
});

router.post("/", auth, (req, res) => {
  const { isbn, title, author } = req.body;
  books.push({ isbn, title, author, reviews: [] });
  res.json({ message: "Livro adicionado" });
});

module.exports = router;