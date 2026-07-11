const { generateImageFromPrompt } = require("../services/imageService");

const generateImage = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a prompt."
      });
    }

    if (prompt.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Prompt should be less than 1000 characters."
      });
    }

    const imageUrl = await generateImageFromPrompt(prompt.trim());

    return res.json({
      success: true,
      imageUrl
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to generate image."
    });
  }
};

module.exports = {
  generateImage
};