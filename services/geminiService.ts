
import { GoogleGenAI, Type } from "@google/genai";
import type { Product } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    recommendations: {
      type: Type.ARRAY,
      description: "A list of 3 or fewer recommended product names from the provided list that best fit the user's description. Only return product names that are in the provided list.",
      items: {
        type: Type.STRING
      }
    }
  },
  required: ['recommendations']
};

export const getStyleRecommendations = async (
  userInput: string,
  products: Product[]
): Promise<string[]> => {
  try {
    const productInfo = products.map(p => ({ 
      name: p.name, 
      description: p.description, 
      category: p.category 
    }));
    
    const prompt = `
      You are an expert interior designer and virtual assistant for Hiramoni's Timber & Furniture. 
      A customer is looking for furniture that fits a specific style.
      Customer's style description: "${userInput}"
      
      From the following list of available products, please recommend up to 3 items that would best fit the customer's description.
      Prioritize items that create a cohesive look.
      Only return the exact names of the products from the provided list.

      Available Products:
      ${JSON.stringify(productInfo, null, 2)}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.5,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);

    if (parsedJson && Array.isArray(parsedJson.recommendations)) {
      return parsedJson.recommendations;
    }

    return [];
  } catch (error) {
    console.error("Error fetching style recommendations:", error);
    throw new Error("Failed to get recommendations from AI assistant. Please try again.");
  }
};
