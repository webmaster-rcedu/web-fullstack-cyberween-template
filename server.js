const express = require("express");
const multer = require("multer");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");

const app = express();
const PORT = 3000;

if (!fs.existsSync("database.db")) {
  fs.writeFileSync("database.db", "");
}

const db = new sqlite3.Database("database.db");
const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("photo"), (req, res) => {
  
});

app.get("/photos", (req, res) => {
  
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
