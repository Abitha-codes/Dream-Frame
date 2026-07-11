import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

/**
 * Sends the user's prompt to the backend.
 * The backend securely communicates with Cloudflare Workers AI.
 */
export const generateImage = async (prompt) => {
  try {
    const response = await API.post("/api/generate-image", { prompt });
    return response.data;
  } catch (error) {
    console.error("===== Cloudflare Workers AI ERROR =====");
    console.error(error);

    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error("Unable to connect to the server.");
  }
};