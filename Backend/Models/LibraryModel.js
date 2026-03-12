const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  bookId: {
    type: String,
    unique: true,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  isbn: {
    type: String,
    unique: true
  },
  category: String,
  publisher: String,
  publishedYear: Number,
  totalCopies: Number,
  availableCopies: Number,
  shelfLocation: String,
  status: {
    type: String,
    enum: ["Available", "Issued", "Reserved"],
    default: "Available"
  }
});

module.exports = mongoose.model("Book", bookSchema);