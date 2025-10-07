import { ClerkProvider, ClerkProviderProps } from '@clerk/clerk-expo';
import { tokenCache } from '@clerk/clerk-expo/token-cache';

// Clerk publishable key from environment variable or fallback
const CLERK_PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY || 'pk_test_dGhhbmtmdWwtbW9yYXktNTQuY2xlcmsuYWNjb3VudHMuZGV2JA';

if (!CLERK_PUBLISHABLE_KEY) {
  throw new Error('Missing Publishable Key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env file');
}

export const clerkConfig: ClerkProviderProps = {
  publishableKey: CLERK_PUBLISHABLE_KEY,
  tokenCache,
  appearance: {
    baseTheme: 'light',
    variables: {
      colorPrimary: '#007AFF',
      colorBackground: '#FFFFFF',
      colorInputBackground: '#F8F9FA',
      colorInputText: '#000000',
      colorText: '#000000',
      colorTextSecondary: '#666666',
      borderRadius: '8px',
    },
    elements: {
      formButtonPrimary: {
        backgroundColor: '#007AFF',
        '&:hover': {
          backgroundColor: '#0056CC',
        },
      },
      card: {
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      },
    },
  },
};

export { CLERK_PUBLISHABLE_KEY };
