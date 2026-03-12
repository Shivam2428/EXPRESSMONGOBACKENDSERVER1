const express = require("express");
const router = express.Router();

const Library = require("../Models/LibraryModel");


// Add new book
router.post("/add", async (req, res) => {
  try {
    const newBook = new Library(req.body);
    const savedBook = await newBook.save();
    res.json(savedBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get all books
router.get("/all", async (req, res) => {
  try {
    const books = await Library.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get book by ID
router.get("/:id", async (req, res) => {
  try {
    const book = await Library.findById(req.params.id);
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Update book
router.put("/update/:id", async (req, res) => {
  try {
    const updatedBook = await Library.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Delete book
router.delete("/delete/:id", async (req, res) => {
  try {
    await Library.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;