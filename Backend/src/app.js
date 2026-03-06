const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");
const songRouter = require("./routes/song.routes");

app.use(cookieParser());
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

const authRoutes = require("./routes/auth.routes");

app.use("/api/auth", authRoutes);
app.use("/api/songs", songRouter);

app.get("/", (req, res) => {
  res.send("Welcome to the Moodify API");
});

module.exports = app;
