import shortid from "shortid";
import Url from "../models/url.model.js";

// Create Short URL
export const createShortUrl = async (req, res) => {
  const { originalUrl } = req.body;

  const shortId = shortid.generate();

  const newUrl = new Url({
    originalUrl,
    shortId
  });

  await newUrl.save();

  res.render("index", {
    shortUrl: `http://localhost:3000/${shortId}`
  });
};

// Redirect
export const redirectUrl = async (req, res) => {
  const { id } = req.params;

  const url = await Url.findOne({ shortId: id });

  if (!url) return res.send("URL not found");

  res.redirect(url.originalUrl);
};