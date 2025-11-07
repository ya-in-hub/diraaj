#!/bin/bash

# Build script for static export
echo "🔧 Building static export..."

# Install dependencies
npm install

# Generate Prisma client
npm run db:generate

# Build static export
npm run build

# Export to out folder
npm run export

echo "✅ Build complete! Files are in 'out' folder"
echo "🌐 Ready for Netlify deployment!"