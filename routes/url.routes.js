import express from "express";
import { createShortUrl, redirectUrl } from "../controllers/url.controller.js";

const router = express.Router();

// ✅ HOME ROUTE (IMPORTANT)
router.get("/", (req, res) => {
  res.render("index", { shortUrl: null });
});

router.post("/shorten", createShortUrl);
router.get("/:id", redirectUrl);

export default router;