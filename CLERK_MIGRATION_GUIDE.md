# Clerk Migration Guide

This guide documents the migration from Firebase Auth to Clerk authentication in CreatorCircle.

## What Changed

### 1. Authentication Provider
- **Before**: Firebase Auth with email/password and Google Sign-in
- **After**: Clerk with email/password authentication

### 2. Dependencies
- **Added**: `@clerk/clerk-expo` and `@clerk/clerk-react`
- **Removed**: Firebase Auth dependencies (kept Firestore for data)

### 3. User Type Structure
The `User` interface has been updated to be compatible with Clerk while maintaining backward compatibility:

```typescript
export interface User {
  id: string; // Primary identifier (replaces uid)
  emailAddresses: Array<{
    emailAddress: string;
    id: string;
  }>;
  firstName?: string;
  lastName?: string;
  imageUrl?: string;
  username?: string;
  // Legacy fields for backward compatibility
  uid?: string;
  email?: string;
  displayName?: string;
  photoURL?: string;
}
```

### 4. Configuration Files
- **New**: `src/config/clerk.ts` - Clerk configuration
- **New**: `src/config/tokenCache.ts` - Token caching for React Native
- **Updated**: `app.json` - Added Clerk plugin

## Setup Instructions

### 1. Get Clerk API Keys
1. Sign up at [clerk.com](https://clerk.com)
2. Create a new application
3. Go to API Keys section
4. Copy your Publishable Key

### 2. Update Configuration
The configuration is already set up to use environment variables. Create a `.env` file in your project root:

```bash
# Create .env file
echo "EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_dGhhbmtmdWwtbW9yYXktNTQuY2xlcmsuYWNjb3VudHMuZGV2JA" > .env
```

Or manually create `.env` file with:
```
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_dGhhbmtmdWwtbW9yYXktNTQuY2xlcmsuYWNjb3VudHMuZGV2JA
```

### 3. Configure Clerk Dashboard
1. In your Clerk dashboard, go to "Authentication" → "Email, Phone, Username"
2. Enable "Email address" as a sign-in method
3. Configure password requirements (minimum 8 characters recommended)
4. Set up email verification if needed

### 4. Configure Google Sign-in (Optional)
1. Go to "Authentication" → "Social Connections"
2. Enable Google OAuth
3. Follow the detailed setup guide in `GOOGLE_SIGNIN_SETUP.md`
4. Configure Google Cloud Console OAuth credentials

### 5. Update Environment Variables (Optional)
For production, consider using environment variables:

```typescript
const CLERK_PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY || 'pk_test_your-key-here';
```

## Key Changes in Code

### AuthContext
- Now uses `useClerkAuth()` and `useUser()` hooks
- Maintains the same interface for backward compatibility
- Handles user data transformation from Clerk format to app format

### LoginScreen
- Uses `useSignIn()` hook instead of Firebase Auth
- Implements password reset with Clerk's strategy system
- Error handling adapted to Clerk's error format

### SignupScreen
- Uses `useSignUp()` hook instead of Firebase Auth
- Password minimum length increased to 8 characters (Clerk default)
- User profile creation happens after successful signup

### App.tsx
- Wrapped with `ClerkProvider` at the root level
- Maintains existing provider hierarchy

## Migration Benefits

1. **Better Developer Experience**: Clerk provides a more modern authentication API
2. **Built-in UI Components**: Clerk offers pre-built authentication components
3. **Better Security**: Clerk handles security best practices automatically
4. **Easier Maintenance**: Less custom authentication code to maintain
5. **Better Error Handling**: More descriptive error messages

## Backward Compatibility

The migration maintains backward compatibility by:
- Keeping legacy fields in the User interface
- Supporting both `uid` and `id` fields
- Maintaining the same AuthContext interface
- Preserving existing user data structure in Firestore

## Testing

After migration, test the following flows:
1. User registration with email/password
2. User login with email/password
3. Password reset functionality
4. User logout
5. Profile creation after signup
6. Navigation between authenticated and unauthenticated states

## Troubleshooting

### Common Issues

1. **"Missing Publishable Key" Error**
   - Ensure you've set the correct publishable key in `src/config/clerk.ts`

2. **Authentication Not Working**
   - Check that Clerk is properly configured in your dashboard
   - Verify the app.json includes the Clerk plugin

3. **User Data Not Loading**
   - Ensure the UserService is updated to handle both old and new user formats
   - Check that the AuthContext is properly transforming Clerk user data

### Debug Mode
Enable Clerk debug mode by adding to your app configuration:

```typescript
const clerkConfig: ClerkProviderProps = {
  publishableKey: CLERK_PUBLISHABLE_KEY,
  tokenCache,
  appearance: {
    // ... existing config
  },
  // Add this for debugging
  __unstable_environment: 'development',
};
```

## Next Steps

1. Set up your Clerk dashboard with the appropriate settings
2. Update the publishable key in the configuration
3. Test the authentication flow
4. Consider adding additional Clerk features like social logins
5. Remove any remaining Firebase Auth references if not needed

## Support

- [Clerk Documentation](https://clerk.com/docs)
- [Clerk React Native Guide](https://clerk.com/docs/quickstarts/react-native)
- [Clerk Support](https://clerk.com/support)
