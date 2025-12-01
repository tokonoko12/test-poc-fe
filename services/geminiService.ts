import { GoogleGenAI, Type } from "@google/genai";
import { Movie } from "../types";
import { tmdb } from "./tmdbService";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Schema for structured movie output - we just ask for titles and reasoning now
const movieSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      reasoning: { type: Type.STRING, description: "Why this movie fits the user request" }
    },
    required: ["title", "reasoning"]
  }
};

export const getAIRecommendations = async (userQuery: string): Promise<Partial<Movie>[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Recommend 5 specific real movies or TV shows based on this request: "${userQuery}". 
      Return only the titles and a short reasoning for each.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: movieSchema,
        systemInstruction: "You are a movie expert. Provide specific, real movie or TV show titles that match the user's mood or query.",
      },
    });

    const text = response.text;
    if (!text) return [];

    const rawData = JSON.parse(text);
    
    // For each recommendation, search TMDB to get real metadata and images
    const enrichedResults = await Promise.all(rawData.map(async (item: any) => {
      try {
        const searchResults = await tmdb.searchMulti(item.title);
        if (searchResults.length > 0) {
          // Take the first result (most relevant)
          const movie = searchResults[0];
          // Use the AI's reasoning as the description for the chat context if desired, 
          // or append it. For now, we'll keep the TMDB description but maybe store reasoning elsewhere 
          // or overwrite description for the chat view specifically.
          // Let's overwrite description with reasoning for the chat context so the user sees WHY it was recommended.
          return {
            ...movie,
            description: item.reasoning
          };
        }
        return null;
      } catch (e) {
        console.warn(`Failed to fetch TMDB data for ${item.title}`, e);
        return null;
      }
    }));

    return enrichedResults.filter((item): item is Movie => item !== null);

  } catch (error) {
    console.error("Gemini API Error:", error);
    return [];
  }
};