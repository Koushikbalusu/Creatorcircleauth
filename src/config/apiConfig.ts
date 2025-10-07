// API Configuration for AI Services
import Constants from 'expo-constants';

type ExtraConfig = {
  OPENAI_API_KEY?: string;
  GEMINI_API_KEY?: string;
  PERPLEXITY_API_KEY?: string;
};

const extra: ExtraConfig = (Constants.expoConfig?.extra ?? (Constants.manifest as any)?.extra ?? {}) as ExtraConfig;

export const API_CONFIG = {
  // OpenAI API Configuration
  OPENAI_API_KEY: extra.OPENAI_API_KEY ?? '',
  OPENAI_BASE_URL: 'https://api.openai.com/v1',

  // Google Gemini API
  GEMINI_API_KEY: extra.GEMINI_API_KEY ?? '',
  GEMINI_BASE_URL: 'https://generativelanguage.googleapis.com/v1beta',

  // Perplexity AI API
  PERPLEXITY_API_KEY: extra.PERPLEXITY_API_KEY ?? '',
  PERPLEXITY_BASE_URL: 'https://api.perplexity.ai',

  // API Settings
  MAX_TOKENS: 1000,
  TEMPERATURE: 0.7,
  TIMEOUT: 30000, // 30 seconds
};

// API Provider Types
export type APIProvider = 'openai' | 'gemini' | 'perplexity' | 'firebase';

// Current active provider
export const ACTIVE_PROVIDER: APIProvider = 'gemini';
