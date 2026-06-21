import OpenAI from 'openai';
import { config } from '../config.js';

export function getOpenAIClient() {
  return new OpenAI({
    apiKey: config.apiKey,
    baseURL: config.baseUrl,
  });
}
