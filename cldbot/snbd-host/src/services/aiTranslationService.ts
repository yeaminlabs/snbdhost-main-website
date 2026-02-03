import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(API_KEY);

export async function translateWithAI(text: string, targetLang: string = "Bengali"): Promise<string> {
    if (!API_KEY) {
        console.warn("Gemini API key not found. Please set VITE_GEMINI_API_KEY in your .env file.");
        return text;
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `Translate the following web content into ${targetLang}. 
        Keep the tone professional, technical, and premium. 
        Maintain any special characters or formatting. 
        Only return the translated text.
        
        Text to translate:
        "${text}"`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text().trim();
    } catch (error) {
        console.error("AI Translation Error:", error);
        return text;
    }
}
