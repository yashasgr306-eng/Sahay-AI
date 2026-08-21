/// <reference types="vite/client" />
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "AIzaSyADGqwViDCEJYO5gsKbC3hrWrPJybLddIk";
const genAI = new GoogleGenerativeAI(apiKey);

export const textModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
export const visionModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function fileToGenerativePart(file: File): Promise<{ inlineData: { data: string; mimeType: string } }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = (reader.result as string).split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type
        }
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
