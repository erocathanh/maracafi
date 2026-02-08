import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

// Initialize the Gemini AI client
// Note: In a production environment, this should be proxied through a backend to protect the API Key.
// For this demo, we use the process.env.API_KEY directly.
// Thêm chữ NEXT_PUBLIC_GEMINI_ vào trước tên biến
const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || "" });

/**
 * Converts a File object to a base64 string suitable for the Gemini API.
 */
const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data url prefix (e.g. "data:image/jpeg;base64,")
      const base64 = base64String.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Analyzes a nail art image to determine style and suggest mock salons.
 */
export const analyzeNailStyle = async (imageFile: File): Promise<AnalysisResult> => {
  try {
    const base64Data = await fileToGenerativePart(imageFile);

    const model = "gemini-2.5-flash-image"; // Optimized for visual tasks
    
    const prompt = `
      Analyze this image of nail art. 
      Identify the color palette, the specific nail technique (e.g., French tip, Ombre, Chrome, 3D Art), and the difficulty level.
      
      Then, generate 3 FICTIONAL, high-end nail salons located in London, UK that would specialize in this specific style.
      For each salon, provide a realistic name, a location in London (e.g., Soho, Shoreditch, Kensington), a rating (4.0-5.0), and a price range (££ - ££££).
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: imageFile.type,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            styleDescription: { type: Type.STRING, description: "A sophisticated description of the nail look." },
            colors: { type: Type.ARRAY, items: { type: Type.STRING } },
            technique: { type: Type.STRING, description: "The primary technique used." },
            recommendedSalons: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  location: { type: Type.STRING },
                  rating: { type: Type.NUMBER },
                  matchScore: { type: Type.NUMBER, description: "Percentage match 80-100" },
                  priceRange: { type: Type.STRING },
                  specialties: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      const result = JSON.parse(response.text) as AnalysisResult;
      return result;
    } else {
      throw new Error("No analysis generated.");
    }

  } catch (error) {
    console.error("Error analyzing nail style:", error);
    // Fallback mock data in case of API failure or missing key for demo purposes
    return {
      styleDescription: "We couldn't analyze the image live (check API Key), but here is a sample result for a Classic Red Gel Manicure.",
      colors: ["#FF0000", "#FFFFFF"],
      technique: "Gel Polish",
      recommendedSalons: [
        {
          id: "1",
          name: "The London Lacquer Lab",
          location: "Shoreditch, London",
          rating: 4.9,
          matchScore: 98,
          priceRange: "£££",
          specialties: ["Nail Art", "Gel"]
        },
        {
          id: "2",
          name: "Royal Tips Kensington",
          location: "Kensington, London",
          rating: 4.7,
          matchScore: 92,
          priceRange: "££££",
          specialties: ["Luxury Spa", "Extensions"]
        }
      ]
    };
  }
};