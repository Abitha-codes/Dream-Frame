const express = require("express");
const router = express.Router();
const { generateImage } = require("../controllers/imageController");

// POST /generate-image — accepts a prompt and returns a generated image URL
router.post("/generate-image", generateImage);

module.exports = router;
