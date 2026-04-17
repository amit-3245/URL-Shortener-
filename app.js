import express from "express";
import bodyParser from "body-parser";
import connectDB from "./config/db.js";
import urlRoutes from "./routes/url.routes.js";

const app = express();

// DB connect
connectDB();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// Routes
app.use("/", urlRoutes);

// Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});