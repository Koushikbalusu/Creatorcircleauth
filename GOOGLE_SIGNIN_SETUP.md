# Google Sign-in Setup with Clerk

This guide will help you set up Google Sign-in with Clerk in your CreatorCircle app.

## Prerequisites

- Clerk account and application set up
- Google Cloud Console account
- Expo development environment

## Step 1: Configure Google OAuth in Clerk Dashboard

1. **Go to your Clerk Dashboard**
   - Navigate to [clerk.com](https://clerk.com) and sign in
   - Select your application

2. **Enable Google OAuth**
   - Go to "Authentication" → "Social Connections"
   - Find "Google" and click "Configure"
   - Toggle "Enable Google" to ON

3. **Get Google OAuth Credentials**
   - Click "Add Google OAuth app"
   - You'll need to create OAuth credentials in Google Cloud Console

## Step 2: Set up Google Cloud Console

1. **Go to Google Cloud Console**
   - Navigate to [console.cloud.google.com](https://console.cloud.google.com)
   - Create a new project or select existing one

2. **Enable Google+ API**
   - Go to "APIs & Services" → "Library"
   - Search for "Google+ API" and enable it
   - Also enable "Google OAuth2 API"

3. **Create OAuth 2.0 Credentials**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth 2.0 Client IDs"
   - Choose "Web application" as the application type

4. **Configure OAuth Client**
   - **Name**: CreatorCircle App
   - **Authorized JavaScript origins**: 
     - `https://your-clerk-domain.clerk.accounts.dev` (get this from Clerk)
     - `http://localhost:8081` (for development)
   - **Authorized redirect URIs**:
     - `https://your-clerk-domain.clerk.accounts.dev/v1/oauth_callback` (get this from Clerk)

5. **Get Credentials**
   - Copy the **Client ID** and **Client Secret**
   - You'll need these for Clerk configuration

## Step 3: Configure Clerk with Google Credentials

1. **Back in Clerk Dashboard**
   - Go to "Authentication" → "Social Connections" → "Google"
   - Enter your Google **Client ID** and **Client Secret**
   - Click "Save"

2. **Test the Configuration**
   - The Google sign-in should now be available in your app

## Step 4: Configure App.json for Google Sign-in

Your `app.json` should include the Google OAuth configuration:

```json
{
  "expo": {
    "scheme": "creatorcircle",
    "ios": {
      "bundleIdentifier": "com.creatorcircle.app"
    },
    "android": {
      "package": "com.creatorcircle.app"
    }
  }
}
```

## Step 5: Test Google Sign-in

1. **Start your development server**
   ```bash
   npm start
   ```

2. **Test the flow**
   - Open your app
   - Go to Login or Signup screen
   - Click "Continue with Google"
   - You should be redirected to Google's OAuth flow
   - After successful authentication, you'll be redirected back to your app

## Troubleshooting

### Common Issues

1. **"Invalid redirect URI" error**
   - Make sure the redirect URI in Google Cloud Console matches exactly what Clerk provides
   - Check that there are no trailing slashes or extra characters

2. **"Client ID not found" error**
   - Verify the Client ID is correctly entered in Clerk dashboard
   - Make sure the Google Cloud Console project is active

3. **App not opening after Google auth**
   - Check that your app scheme (`creatorcircle://`) is properly configured
   - Verify the deep linking setup in your app

4. **"OAuth error" in console**
   - Check the browser console for detailed error messages
   - Verify all OAuth settings in both Google Cloud Console and Clerk

### Debug Steps

1. **Check Clerk Dashboard**
   - Go to "Authentication" → "Social Connections" → "Google"
   - Verify the configuration is saved and shows as "Connected"

2. **Check Google Cloud Console**
   - Verify the OAuth client is created and active
   - Check that the redirect URIs are correct

3. **Check App Configuration**
   - Verify your app scheme is correct
   - Check that the Clerk publishable key is properly set

## Production Setup

For production deployment:

1. **Update Redirect URIs**
   - Add your production domain to authorized origins
   - Add production redirect URI to Google Cloud Console

2. **Update App Configuration**
   - Update bundle identifiers for production
   - Configure proper deep linking for production

3. **Test Production Flow**
   - Test Google sign-in on production build
   - Verify user data is properly created

## Security Notes

- Never commit OAuth credentials to version control
- Use environment variables for sensitive configuration
- Regularly rotate OAuth credentials
- Monitor OAuth usage in Google Cloud Console

## Support

- [Clerk OAuth Documentation](https://clerk.com/docs/authentication/social-connections/oauth)
- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Expo Auth Session Documentation](https://docs.expo.dev/versions/latest/sdk/auth-session/)

## Next Steps

After setting up Google Sign-in:

1. Test the complete authentication flow
2. Verify user profile creation works correctly
3. Test on both iOS and Android devices
4. Consider adding other OAuth providers (Apple, Facebook, etc.)
5. Implement proper error handling and user feedback
