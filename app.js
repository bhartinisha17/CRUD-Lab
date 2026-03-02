 require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");

const app = express();
const PORT = 3000;

const Plant = require("./models/Plant");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* ========================
   RESTful ROUTES
======================== */

// INDEX - GET /plants
app.get("/plants", async (req, res) => {
  const plants = await Plant.find();
  res.render("plants/index", { plants });
});

// NEW - GET /plants/new
app.get("/plants/new", (req, res) => {
  res.render("plants/new");
});

// CREATE - POST /plants
app.post("/plants", async (req, res) => {
  await Plant.create(req.body);
  res.redirect("/plants");
});

// SHOW - GET /plants/:id
app.get("/plants/:id", async (req, res) => {
  const plant = await Plant.findById(req.params.id);
  res.render("plants/show", { plant });
});

// EDIT - GET /plants/:id/edit
app.get("/plants/:id/edit", async (req, res) => {
  const plant = await Plant.findById(req.params.id);
  res.render("plants/edit", { plant });
});

// UPDATE - PUT /plants/:id
app.put("/plants/:id", async (req, res) => {
  await Plant.findByIdAndUpdate(req.params.id, req.body);
  res.redirect(`/plants/${req.params.id}`);
});

// DELETE - DELETE /plants/:id
app.delete("/plants/:id", async (req, res) => {
  await Plant.findByIdAndDelete(req.params.id);
  res.redirect("/plants");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});