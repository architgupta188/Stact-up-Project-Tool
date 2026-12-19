import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';
import { env } from './env.js';

const SAFETY_SETTINGS = [
  { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
];

function createGeminiModel(responseMimeType: 'application/json' | 'text/plain') {
  if (!env.GEMINI_API_KEY || env.GEMINI_API_KEY === 'enter your api') {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
  return genAI.getGenerativeModel({
    model: 'gemini-flash-lite-latest',
    safetySettings: SAFETY_SETTINGS,
    generationConfig: {
      responseMimeType,
      temperature: responseMimeType === 'application/json' ? 0.4 : 0.6,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 8192,
    },
  });
}

let cachedJsonModel: ReturnType<GoogleGenerativeAI['getGenerativeModel']> | null = null;
let cachedChatModel: ReturnType<GoogleGenerativeAI['getGenerativeModel']> | null = null;

export function getGeminiPro() {
  if (!cachedJsonModel) {
    cachedJsonModel = createGeminiModel('application/json');
  }
  return cachedJsonModel;
}

export function getGeminiChat() {
  if (!cachedChatModel) {
    cachedChatModel = createGeminiModel('text/plain');
  }
  return cachedChatModel;
}
