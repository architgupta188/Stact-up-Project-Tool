import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';
import { env } from './env.js';
function getGeminiModel() {
    if (!env.GEMINI_API_KEY || env.GEMINI_API_KEY === 'enter your api') {
        throw new Error('GEMINI_API_KEY is not configured');
    }
    const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
    return genAI.getGenerativeModel({
        model: 'gemini-flash-lite-latest',
        safetySettings: [
            { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
            { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
            { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
        ],
        generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.4,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 8192,
        },
    });
}
let cachedModel = null;
export function getGeminiPro() {
    if (!cachedModel) {
        cachedModel = getGeminiModel();
    }
    return cachedModel;
}
//# sourceMappingURL=gemini.js.map