#!/bin/zsh

# Invoice Extractor - Shortcut Script
# Copy this entire script into Shortcuts.app "Run Shell Script" action

# Load nvm (Node Version Manager)
export NVM_DIR="/Users/marekmajerski/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Use absolute path (Shortcuts runs in restricted context)
cd /Users/marekmajerski/Github/invoice-extractor || {
    echo "❌ ERROR: Cannot find project directory"
    echo "Expected: /Users/marekmajerski/Github/invoice-extractor"
    echo "Current directory: $(pwd)"
    exit 1
}

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "❌ ERROR: npm not found in PATH"
    echo "PATH: $PATH"
    echo ""
    echo "Try running 'which npm' in Terminal to find npm location"
    exit 1
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "⚠️  WARNING: node_modules not found"
    echo "Run 'npm install' in Terminal first"
    exit 1
fi

# Run the extractor
echo "🚀 Starting invoice extraction..."
npm start 2>&1

