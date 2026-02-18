# Running TypeScript Script from Shortcuts.app

Yes! You can run the TypeScript invoice extractor from macOS Shortcuts.app. This gives you the best of both worlds:
- **Power of TypeScript** - Full functionality, better performance
- **Convenience of Shortcuts** - Menu bar access, keyboard shortcuts, automation

## 🎯 Benefits

| Feature | Pure AppleScript | TypeScript via Shortcut |
|---------|------------------|-------------------------|
| **Performance** | Slower | ⚡ Faster |
| **Features** | Limited | ✅ Full (EML export, etc.) |
| **Debugging** | Difficult | ✅ Easy with logs |
| **Menu Bar Access** | ✅ Yes | ✅ Yes |
| **Keyboard Shortcut** | ✅ Yes | ✅ Yes |
| **Scheduled Automation** | ✅ Yes | ✅ Yes |

## 📋 Prerequisites

1. ✅ TypeScript script already set up (`npm install` completed)
2. ✅ Test script works (`npm test` passes)
3. ✅ Shortcuts.app installed (built into macOS)

## 🚀 Method 1: Simple Shell Command (Recommended)

### Step 1: Create New Shortcut

1. Open **Shortcuts.app**
2. Click **+** to create new shortcut
3. Name it: **"Extract Invoices (TypeScript)"**

### Step 2: Add Run Shell Script Action

1. Search for **"Run Shell Script"**
2. Drag it to the editor
3. Configure:
   - **Shell**: `/bin/zsh`
   - **Input**: (leave as "Shortcut Input")
   - **Pass input**: "as arguments"

### Step 3: Paste This Script

**IMPORTANT**: Replace `YOUR_USERNAME` with your actual macOS username!

```bash
#!/bin/zsh

# Navigate to project directory (use FULL absolute path)
cd /Users/YOUR_USERNAME/Github/invoice-extractor || exit 1

# Load npm (if using Homebrew)
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

# Run the TypeScript extractor
npm start 2>&1
```

**To find your username**: Open Terminal and run `whoami`

**Example**: If your username is `marekmajerski`, use:
```bash
cd /Users/marekmajerski/Github/invoice-extractor || exit 1
```

**Why absolute path?**: Shortcuts.app runs in a restricted context where `~` and `$HOME` don't work correctly.

### Step 4: Add Notification

1. Search for **"Show Notification"**
2. Drag below the shell script
3. Configure:
   - **Title**: "Invoice Extraction Complete"
   - **Body**: Select "Shell Script" output from variables

### Step 5: Test It

1. Click the ▶️ Play button
2. Wait for completion (may take 30-60 seconds)
3. Check notification for results

✅ **Done!** You can now run the TypeScript script from Shortcuts.

---

## 🎨 Method 2: With Progress Notifications

For a better user experience with progress updates:

### Shortcut Actions

1. **Show Notification**
   - Title: "Starting Invoice Extraction..."
   - Body: "Searching Mail.app for invoices"

2. **Run Shell Script**
   ```bash
   #!/bin/zsh
   cd $HOME/Github/invoice-extractor
   npm start 2>&1
   ```

3. **Set Variable**
   - Variable Name: "Result"
   - Value: Shell Script output

4. **Show Notification**
   - Title: "Extraction Complete ✅"
   - Body: [Result variable]

---

## 🔄 Method 3: With Custom Month Input

To specify which month to extract:

### Step 1: Add Ask for Input

1. **Ask for Input**
   - Prompt: "Extract invoices from which month? (YYYY-MM, or leave blank for last month)"
   - Default Answer: (empty)
   - Input Type: Text

### Step 2: Modify Shell Script

```bash
#!/bin/zsh

cd $HOME/Github/invoice-extractor

# Get input month (if provided)
MONTH="$1"

if [ -z "$MONTH" ]; then
    # No input - run default (previous month)
    npm start 2>&1
else
    # Custom month - modify the script to accept parameter
    # For now, run default (you'd need to modify mail-invoice-extractor.ts)
    echo "Custom month support coming soon. Running for previous month..."
    npm start 2>&1
fi
```

**Note**: To support custom months, you'd need to modify `mail-invoice-extractor.ts` to accept command-line arguments.

---

## ⚙️ Advanced: Add to Menu Bar

1. Right-click your shortcut
2. Select **"Add to Menu Bar"**
3. Now accessible from menu bar anytime!

## ⌨️ Advanced: Add Keyboard Shortcut

1. Right-click your shortcut
2. Select **"Add Keyboard Shortcut"**
3. Assign keys (e.g., **⌘⌥I** for Invoice)

## 📅 Advanced: Schedule Monthly Automation

### Step 1: Create Automation

1. Go to **Automation** tab in Shortcuts.app
2. Click **+** button
3. Select **"Time of Day"**

### Step 2: Configure Schedule

- **Time**: 9:00 AM
- **Repeat**: Monthly
- **Day**: 1st of the month

### Step 3: Add Action

1. Click **"Add Action"**
2. Search for **"Run Shortcut"**
3. Select **"Extract Invoices (TypeScript)"**
4. Click **Done**

✅ **Automated!** Script runs automatically on the 1st of each month.

---

## 🐛 Troubleshooting

### "no such file or directory: /var/root/Github/invoice-extractor"

**Problem**: Shortcuts.app runs in a restricted context where `~` and `$HOME` resolve to `/var/root` instead of your home directory.

**Solution**: Use the **full absolute path** with your actual username

```bash
# ❌ Wrong - doesn't work in Shortcuts
cd ~/Github/invoice-extractor
cd $HOME/Github/invoice-extractor

# ✅ Correct - use your actual username
cd /Users/marekmajerski/Github/invoice-extractor

# Or use this to get username dynamically (slower but works)
cd /Users/$(stat -f%Su /dev/console)/Github/invoice-extractor
```

**To find your username**: Run `whoami` in Terminal.

### "npm: command not found"

**Problem**: Shell can't find npm

**Solution**: Use full path to npm

```bash
#!/bin/zsh

cd $HOME/Github/invoice-extractor

# Use full path to npm (find it with: which npm)
/usr/local/bin/npm start 2>&1

# Or use nvm if you use it
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
npm start 2>&1
```

### Script runs but no output shown

**Problem**: Output not captured

**Solution**: Ensure `2>&1` is at the end of the command to capture both stdout and stderr

### Permission denied

**Problem**: Shortcuts doesn't have permission

**Solution**:
1. System Preferences → Security & Privacy → Privacy → Automation
2. Enable Shortcuts to control Terminal/Mail/Finder

### Script takes too long

**Problem**: Shortcut times out

**Solution**: Run in background

```bash
#!/bin/zsh

cd $HOME/Github/invoice-extractor

# Run in background and save output
npm start > /tmp/invoice-extract.log 2>&1 &

# Show the process started
echo "Invoice extraction started in background. Check /tmp/invoice-extract.log for results."
```

---

## 💡 Tips & Best Practices

1. **Test First**: Run `npm test` before creating the shortcut
2. **Check Logs**: TypeScript version has better logging than AppleScript
3. **Performance**: TypeScript is faster for large mailboxes
4. **Debugging**: Check `/tmp/invoice-extract.log` if issues occur
5. **Updates**: When you update the TypeScript code, the shortcut automatically uses the new version

---

## 📊 Comparison: Which Method to Use?

| Use Case | Recommended Method |
|----------|-------------------|
| **Quick setup, no coding** | Pure AppleScript shortcut |
| **Best performance** | TypeScript via shortcut |
| **Most features** | TypeScript via shortcut |
| **Easiest debugging** | TypeScript via shortcut |
| **No Node.js installed** | Pure AppleScript shortcut |
| **Sharing with non-technical users** | Pure AppleScript shortcut |

---

## 🎉 You're Done!

You now have three ways to run the invoice extractor:

1. **Command line**: `npm start`
2. **Shortcuts.app (AppleScript)**: No dependencies
3. **Shortcuts.app (TypeScript)**: Best of both worlds ✨

Choose the method that works best for your workflow!

