const axios = require("axios");

const generateImageFromPrompt = async (prompt) => {
  try {
    const response = await axios.post(
      `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/stabilityai/stable-diffusion-xl-base-1.0`,
      {
        prompt,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        responseType: "arraybuffer",
      }
    );

    const base64 = Buffer.from(response.data, "binary").toString("base64");

    return `data:image/png;base64,${base64}`;
  } catch (error) {
    console.error(
      "Cloudflare AI Error:",
      error.response?.data?.toString() || error.message
    );

    throw new Error("Failed to generate image. Please try again.");
  }
};

module.exports = {
  generateImageFromPrompt,
};