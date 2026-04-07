require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const connectDB = require("./config/database");

const authorRoute = require("./routes/authorRoute");
const studentRoute = require("./routes/studentRoute");
const attendantRoute = require("./routes/attendantRoute");
const bookRoute = require("./routes/bookRoute");

const app = express();

// Middlewar
app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("MongoDB error:", err));


app.use("/api/authors", authorRoute);
app.use("/api/students", studentRoute);
app.use("/api/attendants", attendantRoute);
app.use("/api/books", bookRoute);

app.get("/", (req, res) => {
    res.send("Library API running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});