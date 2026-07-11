import axios from "axios";

/**
 * Sends the user's prompt to the backend.
 * The backend securely communicates with Cloudflare Workers AI.
 */
export const generateImage = async (prompt) => {
  try {
    const response = await axios.post("/api/generate-image", { prompt });
    return response.data;
  } catch (error) {
  console.error("===== Cloudflare Workers AI ERROR =====");
  console.error(error);

  if (error.cause) {
    console.error("Cause:", error.cause);
  }

  throw error;
}
};