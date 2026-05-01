const express = require("express");
const app = express();

// EJS set karo
app.set("view engine", "ejs");

// Route
app.get("/", (req, res) => {
  const courses = ["Node.js", "MongoDB", "React", "Express"];
  res.render("index", { courses });
});

// Server start
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});