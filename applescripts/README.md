# AppleScript Files for Shortcuts.app

This folder contains ready-to-use AppleScript files for creating macOS Shortcuts.

## 📁 Files

### 1. `test-mail-connection.applescript`
Tests if Mail.app is accessible and can read emails.

**Use in Shortcuts:**
1. Create new shortcut
2. Add "Run AppleScript" action
3. Copy and paste this script
4. Add "Show Alert" action to display results

### 2. `extract-invoice-emails.applescript`
Basic version - extracts invoice emails and saves attachments with original filenames.

**Features:**
- Searches previous month by default
- Supports custom month input (YYYY-MM)
- Saves to `~/invoices/YYYY-MM/`
- Original attachment filenames preserved

### 3. `extract-invoice-emails-enhanced.applescript`
Enhanced version - saves attachments with descriptive filenames.

**Features:**
- All features from basic version
- Enhanced file naming: `DATE_SENDER_SUBJECT_FILENAME.ext`
- Example: `2026-01-15_John_Doe_Invoice_12345.pdf`
- Better organization and searchability

## 🚀 Quick Start

### Option 1: Use in Shortcuts.app

1. Open the `.applescript` file in a text editor
2. Copy the entire contents
3. Open Shortcuts.app
4. Create a new shortcut
5. Add "Run AppleScript" action
6. Paste the script
7. Configure additional actions (notifications, alerts, etc.)

See `SHORTCUTS_STEP_BY_STEP.md` for detailed instructions.

### Option 2: Run Directly in Script Editor

1. Double-click the `.applescript` file
2. Opens in Script Editor
3. Click the ▶️ Run button
4. Enter input when prompted (or leave blank)

### Option 3: Run from Terminal

```bash
# Test Mail connection
osascript applescripts/test-mail-connection.applescript

# Extract invoices (previous month)
osascript applescripts/extract-invoice-emails.applescript ""

# Extract invoices (specific month)
osascript applescripts/extract-invoice-emails.applescript "2026-01"
```

## 🔧 Customization

### Change Keywords

Edit the `keywords` array in the script:

```applescript
set keywords to {"invoice", "faktura", "your-keyword-here"}
```

### Change Output Directory

Edit the `outputFolder` line:

```applescript
set outputFolder to (path to desktop as text) & "invoices:" & targetYear & "-" & monthStr & ":"
```

### Search Different Mailbox

Change `inbox` to another mailbox:

```applescript
-- Search in "Work" mailbox
set allMessages to messages of mailbox "Work"

-- Search all mailboxes
set allMessages to every message of every mailbox
```

## 📋 Script Comparison

| Feature | Basic | Enhanced |
|---------|-------|----------|
| **File Naming** | Original | DATE_SENDER_SUBJECT_FILE |
| **Performance** | Faster | Slightly slower |
| **Organization** | Good | Excellent |
| **File Size** | Smaller | Larger (helper functions) |
| **Recommended For** | Quick extraction | Long-term organization |

## 🐛 Troubleshooting

### "Not authorized to send Apple events"

**Solution:**
1. System Preferences → Security & Privacy → Privacy → Automation
2. Enable Script Editor (or Shortcuts) to control Mail

### Script runs but no files saved

**Solution:**
- Check if `~/invoices/` folder was created
- Verify Mail.app has emails matching the criteria
- Try running test-mail-connection.applescript first

### "Can't get message 1 of inbox"

**Solution:**
- Ensure you have emails in your inbox
- Check if Mail.app is running
- Verify mailbox name is correct

## 💡 Tips

1. **Test First**: Always run `test-mail-connection.applescript` before extracting
2. **Backup**: Scripts don't delete emails, only copy attachments
3. **Performance**: Enhanced version is slower due to file renaming
4. **Debugging**: Run in Script Editor to see detailed error messages
5. **Logging**: Add `log "message"` statements for debugging

## 📚 Learn More

- **AppleScript Guide**: Open Script Editor → Help → AppleScript Language Guide
- **Mail Dictionary**: Script Editor → File → Open Dictionary → Mail
- **Shortcuts Guide**: See `SHORTCUTS_GUIDE.md` in parent folder

## 🔒 Privacy

- All scripts run locally on your Mac
- No data sent to external servers
- Scripts only read emails and save attachments
- You can review the code before running

## 📄 License

MIT License - Free to use and modify

---

**Ready to use?** Copy a script and paste it into Shortcuts.app!

