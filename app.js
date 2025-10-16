const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/naac_manuu", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/auth", authRoutes);

// Serve frontend files
app.use(express.static(path.join(__dirname, "frontend")));

// Default routes
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "frontend", "index.html")));
app.get("/login", (req, res) => res.sendFile(path.join(__dirname, "frontend", "login.html")));
app.get("/register", (req, res) => res.sendFile(path.join(__dirname, "frontend", "register.html")));
app.get("/dashboard", (req, res) => res.sendFile(path.join(__dirname, "frontend", "dashboard.html")));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
