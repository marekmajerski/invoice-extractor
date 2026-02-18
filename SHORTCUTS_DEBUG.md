# Debug Shortcuts Issues

If you're getting errors when running the TypeScript script from Shortcuts, use this debug script to identify the problem.

## 🔍 Debug Script

Replace your shortcut's shell script with this debug version:

```bash
#!/bin/zsh

echo "=== DEBUG INFO ==="
echo "Current user: $(whoami)"
echo "Current directory: $(pwd)"
echo "Home directory: $HOME"
echo ""

echo "=== CHECKING PROJECT DIRECTORY ==="
if [ -d "$HOME/Github/invoice-extractor" ]; then
    echo "✅ Project directory exists"
    ls -la "$HOME/Github/invoice-extractor" | head -10
else
    echo "❌ Project directory NOT found at: $HOME/Github/invoice-extractor"
    echo ""
    echo "Searching for invoice-extractor..."
    find "$HOME" -name "invoice-extractor" -type d 2>/dev/null | head -5
fi

echo ""
echo "=== CHECKING NODE/NPM ==="
which node
which npm
node --version 2>&1
npm --version 2>&1

echo ""
echo "=== CHECKING PACKAGE.JSON ==="
if [ -f "$HOME/Github/invoice-extractor/package.json" ]; then
    echo "✅ package.json exists"
else
    echo "❌ package.json NOT found"
fi

echo ""
echo "=== CHECKING NODE_MODULES ==="
if [ -d "$HOME/Github/invoice-extractor/node_modules" ]; then
    echo "✅ node_modules exists"
else
    echo "❌ node_modules NOT found - run 'npm install' first"
fi
```

## 📋 How to Use

1. **Create a new shortcut** (or edit existing)
2. **Add "Run Shell Script" action**
3. **Paste the debug script above**
4. **Add "Show Alert" action** (not notification - alert shows more text)
   - Title: "Debug Results"
   - Message: Select "Shell Script" output
5. **Run it** and share the output with me

## 🔧 Common Issues & Solutions

### Issue 1: Directory Not Found

**If debug shows**: `❌ Project directory NOT found`

**Solution**: The project might be in a different location. Check the "Searching for invoice-extractor..." output.

**Fix**: Update the path in your script to match the actual location.

### Issue 2: npm Not Found

**If debug shows**: `npm: command not found`

**Solution A**: Use full path to npm

```bash
#!/bin/zsh
cd $HOME/Github/invoice-extractor
/opt/homebrew/bin/npm start 2>&1
```

**Solution B**: Find npm location first

Run this in Terminal:
```bash
which npm
```

Then use that full path in your shortcut.

**Solution C**: If using nvm

```bash
#!/bin/zsh

# Load nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

cd $HOME/Github/invoice-extractor
npm start 2>&1
```

### Issue 3: node_modules Not Found

**If debug shows**: `❌ node_modules NOT found`

**Solution**: Install dependencies first

Run in Terminal:
```bash
cd ~/Github/invoice-extractor
npm install
```

Then try the shortcut again.

### Issue 4: Permission Denied

**Solution**: Grant Shortcuts permissions

1. System Preferences → Security & Privacy → Privacy
2. Go to **"Automation"**
3. Enable Shortcuts to control:
   - Terminal
   - Mail
   - Finder
4. Go to **"Full Disk Access"**
5. Add Shortcuts.app if not already there

### Issue 5: Different User Context

**If debug shows**: `Current user: root` or something other than your username

**Solution**: This is a Shortcuts.app limitation. Use the AppleScript version instead, or run via Automator.

## 🎯 Alternative: Use Automator Instead

If Shortcuts continues to have issues, try Automator (more reliable for shell scripts):

### Create Automator Quick Action

1. **Open Automator**
2. **New Document** → **Quick Action**
3. **Add "Run Shell Script" action**
4. **Paste**:
   ```bash
   #!/bin/zsh
   cd $HOME/Github/invoice-extractor
   npm start 2>&1
   ```
5. **Save as**: "Extract Invoices"
6. **Access from**: Services menu or assign keyboard shortcut in System Preferences

## 📞 Still Having Issues?

Share the output from the debug script and I can provide a specific solution!

