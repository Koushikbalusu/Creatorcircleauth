// API Keys Configuration (read from Expo extra)
import Constants from 'expo-constants';

type ExtraConfig = {
  PERPLEXITY_API_KEY?: string;
};

const extra: ExtraConfig = (Constants.expoConfig?.extra ?? (Constants.manifest as any)?.extra ?? {}) as ExtraConfig;

export const API_KEY = {
  PERPLEXITY_API_KEY: extra.PERPLEXITY_API_KEY ?? '',
  // Add other API keys as needed
};

// ========================================
// PERPLEXITY API SETUP INSTRUCTIONS
// ========================================
// 
// 1. Go to https://www.perplexity.ai/
// 2. Sign up or log in to your account
// 3. Navigate to the API section in your dashboard
// 4. Generate a new API key
// 5. Copy the API key (it should start with 'pplx-')
// 6. Add your key to Expo config (app.json -> expo.extra or app.config.js)
//
// Example:
// PERPLEXITY_API_KEY: 'pplx-1234567890abcdef1234567890abcdef',
//
// ⚠️  IMPORTANT: Never commit real API keys to version control!
// ⚠️  Use environment variables with Expo extra/eas secrets.
//
// ========================================
