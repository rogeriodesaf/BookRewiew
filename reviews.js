const express = require("express");
const router = express.Router();
const books = require("../data/books");
const auth = require("../middleware/auth");

router.post("/:isbn", auth, (req, res) => {
  const { isbn } = req.params;
  const { review } = req.body;
  const book = books.find(b => b.isbn === isbn);
  if (!book) return res.status(404).json({ message: "Livro não encontrado" });

  book.reviews.push({ user: req.user.email, review });
  res.json({ message: "Resenha adicionada" });
});

router.put("/:isbn", auth, (req, res) => {
  const { isbn } = req.params;
  const { review } = req.body;
  const book = books.find(b => b.isbn === isbn);
  if (!book) return res.status(404).json({ message: "Livro não encontrado" });

  const userReview = book.reviews.find(r => r.user === req.user.email);
  if (!userReview) return res.status(404).json({ message: "Resenha não encontrada" });

  userReview.review = review;
  res.json({ message: "Resenha atualizada" });
});

router.delete("/:isbn", auth, (req, res) => {
  const { isbn } = req.params;
  const book = books.find(b => b.isbn === isbn);
  if (!book) return res.status(404).json({ message: "Livro não encontrado" });

  book.reviews = book.reviews.filter(r => r.user !== req.user.email);
  res.json({ message: "Resenha excluída" });
});

module.exports = router;