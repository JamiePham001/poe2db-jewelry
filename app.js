require('dotenv').config();
const express = require("express");
const app = express();
const path = require("node:path");
const indexRouter = require("./routes/index");
const mensRouter = require("./routes/mens");
const womensRouter = require("./routes/womens");

const { error } = require("node:console");

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// routes
app.use("/", indexRouter);
app.use("/men", mensRouter);
app.use("/women", womensRouter);

// caching middleware
app.use((req, res, next) => {
  res.set("Cache-Control", "public, max-age=300"); // Cache responses for 5 minutes
  next();
});

// error handlers
app.use((req, res, next) => {
  const err = new Error("Not Found");
  err.status = 404;
  next(err);
});

app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};
  res.status(err.status || 500);
});

app.listen(3000, (error) => {
  if (error) {
    throw error;
  }

  console.log("Server is running on http://localhost:3000");
});
