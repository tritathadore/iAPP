
import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this context, we'll throw an error to make it clear.
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Generates a quick response using the flash-lite model.
 * @param prompt The user's prompt.
 * @returns The generated text response.
 */
export const generateQuickResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-lite-latest',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error in generateQuickResponse:", error);
    return "I seem to be having trouble connecting to my core systems. Please try again later.";
  }
};

/**
 * Generates a response for complex queries using the pro model with max thinking budget.
 * @param prompt The user's prompt.
 * @returns The generated text response.
 */
export const generateDeepThoughtResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 32768 },
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error in generateDeepThoughtResponse:", error);
    return "My deep thought core has encountered an anomaly. Please rephrase your query.";
  }
};

/**
 * Edits an image based on a text prompt using the flash-image model.
 * @param base64Image The base64 encoded image string.
 * @param mimeType The MIME type of the image.
 * @param prompt The text prompt for editing.
 * @returns The base64 encoded string of the edited image.
 */
export const editImage = async (
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error("No image data found in the response.");
  } catch (error) {
    console.error("Error in editImage:", error);
    throw new Error("Failed to edit the image. Please try a different prompt or image.");
  }
};
