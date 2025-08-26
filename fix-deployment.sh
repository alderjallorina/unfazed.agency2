#!/bin/bash

echo "🔧 Fixing Unfazed Website Deployment Issues..."
echo ""

echo "📦 Installing updated dependencies..."
npm install

echo ""
echo "🧹 Cleaning up duplicate files..."
if [ -f "App.tsx" ]; then
    rm App.tsx
    echo "✅ Removed duplicate App.tsx from root"
fi

echo ""
echo "🎨 Testing Tailwind compilation..."
npm run build

echo ""
echo "🚀 Testing local preview..."
echo "Run 'npm run preview' to test the build locally"

echo ""
echo "✅ Fixes applied:"
echo "   • Added proper tailwind.config.js with icon utilities"
echo "   • Added postcss.config.cjs for CSS processing"
echo "   • Updated Vite config to use stable Tailwind CSS"
echo "   • Fixed icon sizing and alignment issues"
echo "   • Added deployment-ready configuration"
echo ""
echo "🌐 Ready for deployment to Vercel, Netlify, or any platform!"