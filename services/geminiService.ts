
import { GoogleGenAI } from "@google/genai";

export async function generateWallpapers(prompt: string): Promise<string[]> {
  // API Key is automatically sourced from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: `A stunning, high-resolution 9:16 phone wallpaper, ${prompt}`,
        config: {
          numberOfImages: 4,
          outputMimeType: 'image/jpeg',
          aspectRatio: '9:16',
        },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error("No images were generated. The prompt may have been blocked.");
    }

    return response.generatedImages.map(img => `data:image/jpeg;base64,${img.image.imageBytes}`);
  } catch (error) {
    console.error("Error generating images with Gemini:", error);
    throw new Error("Failed to generate wallpapers. Please check your prompt or try again later.");
  }
}
