
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';
import { LesionType } from '../types';

const API_KEY = process.env.API_KEY;

console.log('API Key loaded:', API_KEY ? 'Yes (length: ' + API_KEY.length + ')' : 'No');

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

if (API_KEY.length < 30) {
  console.warn('API key seems too short, may be incomplete');
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-2.5-flash';

const prompt = `
You are a specialized AI assistant for dermatology, designed to analyze dermoscopic images of skin lesions. 
Your task is to classify the lesion into one of the following categories: Melanoma, Basal Cell Carcinoma, Squamous Cell Carcinoma, or Benign Lesion.
If the image is not a skin lesion or is of poor quality, classify it as Undetermined.

Analyze the provided image based on key dermatological features such as:
- Asymmetry: One half of the mole does not match the other.
- Border: The edges are irregular, ragged, notched, or blurred.
- Color: The color is not the same all over and may include different shades of brown or black, or sometimes with patches of pink, red, white, or blue.
- Diameter: The spot is larger than 6 millimeters across.
- Evolving: The mole is changing in size, shape, or color.

Based on your analysis, provide a structured JSON response with the following fields:
- lesionType: The classification of the lesion.
- isMalignant: A boolean indicating if the lesion is likely malignant.
- confidence: A number between 0 and 1 representing your confidence in the classification.
- explanation: A brief explanation of the key visual features in the image that led to your conclusion.
- recommendation: A brief recommendation for the user (e.g., "Consult a dermatologist for a professional diagnosis.").
- lesionTypeExplanation: A brief, general, educational description of what the classified lesion type is (e.g., "Melanoma is a serious form of skin cancer that begins in cells known as melanocytes."). For benign lesions, briefly describe what they are.
`;

export const analyzeSkinLesion = async (imageBase64: string): Promise<AnalysisResult> => {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: imageBase64,
    },
  };

  const textPart = {
    text: prompt
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            lesionType: {
              type: Type.STRING,
              enum: Object.values(LesionType),
              description: 'The classification of the skin lesion.'
            },
            isMalignant: {
              type: Type.BOOLEAN,
              description: 'True if the lesion is likely malignant, false otherwise.'
            },
            confidence: {
              type: Type.NUMBER,
              description: 'A confidence score for the classification, from 0 to 1.'
            },
            explanation: {
              type: Type.STRING,
              description: 'Explanation of the features that led to the diagnosis.'
            },
            recommendation: {
                type: Type.STRING,
                description: 'A brief recommendation for the user.'
            },
            lesionTypeExplanation: {
                type: Type.STRING,
                description: 'A general, educational description of the identified lesion type.'
            }
          },
          required: ["lesionType", "isMalignant", "confidence", "explanation", "recommendation", "lesionTypeExplanation"],
        },
      },
    });

    const jsonString = response.text.trim();
    const parsedResult = JSON.parse(jsonString) as AnalysisResult;

    // Basic validation
    if (!Object.values(LesionType).includes(parsedResult.lesionType)) {
        throw new Error("Invalid lesion type in response");
    }

    return parsedResult;

  } catch (error) {
    console.error("Error in Gemini API call:", error);
    throw new Error("Failed to analyze image with Gemini API.");
  }
};