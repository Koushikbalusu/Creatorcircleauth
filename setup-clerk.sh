#!/bin/bash

# CreatorCircle Clerk Setup Script
echo "🚀 Setting up CreatorCircle with Clerk authentication..."

# Check if .env file exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file with Clerk publishable key..."
    echo "EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_dGhhbmtmdWwtbW9yYXktNTQuY2xlcmsuYWNjb3VudHMuZGV2JA" > .env
    echo "✅ .env file created successfully!"
else
    echo "✅ .env file already exists"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if Expo CLI is installed
if ! command -v expo &> /dev/null; then
    echo "⚠️  Expo CLI not found. Installing globally..."
    npm install -g @expo/cli
fi

echo ""
echo "🎉 Setup complete! You can now run:"
echo "   npm start"
echo ""
echo "📚 Next steps:"
echo "1. Configure your Clerk dashboard at https://clerk.com"
echo "2. Enable email/password authentication"
echo "3. Test the authentication flow in your app"
echo ""
echo "📖 For detailed instructions, see CLERK_MIGRATION_GUIDE.md"
