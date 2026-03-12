require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const libraryRoutes = require("./Routes/LibraryRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("DB Error", err));

app.use("/api", libraryRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});