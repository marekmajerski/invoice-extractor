# Setup Instructions - Mail Invoice Extractor

## 📦 Files Created

Your mail invoice extractor includes the following files:

1. **mail-invoice-extractor.ts** - Main script that extracts invoices
2. **test-mail-connection.ts** - Test script to verify Mail.app access
3. **package.json** - Node.js dependencies and scripts
4. **tsconfig.json** - TypeScript configuration
5. **MAIL_EXTRACTOR_README.md** - Comprehensive documentation
6. **QUICKSTART.md** - Quick start guide
7. **.gitignore** - Git ignore rules

## 🚀 Installation Steps

### 1. Install Node.js Dependencies

```bash
npm install
```

This installs:
- `typescript` - TypeScript compiler
- `ts-node` - Execute TypeScript directly
- `@types/node` - Node.js type definitions

### 2. Grant macOS Permissions

**Critical Step**: You must grant permissions for the script to access Mail.app.

#### Option A: Automatic (Recommended)
1. Run the test script: `npm test`
2. When prompted, click **OK** to allow access

#### Option B: Manual
1. Open **System Preferences** (or **System Settings** on macOS 13+)
2. Navigate to **Security & Privacy** → **Privacy** → **Automation**
3. Find your terminal app (Terminal.app, iTerm2, VS Code, etc.)
4. Check the box next to **Mail**

#### Optional: Full Disk Access
For better file system access:
1. Go to **Security & Privacy** → **Privacy** → **Full Disk Access**
2. Add your terminal application
3. Restart your terminal

### 3. Test the Connection

Before running the main script, test if everything works:

```bash
npm test
```

This will:
- ✅ Check Mail.app accessibility
- ✅ Count inbox messages
- ✅ Read a sample message
- ✅ Test file system access

If all tests pass, you're ready to go!

### 4. Run the Invoice Extractor

```bash
npm start
```

The script will:
1. Search your Mail.app inbox for emails from last month
2. Look for invoice-related keywords
3. Extract attachments or export emails
4. Save everything to `invoices/YYYY-MM/` folder
5. Show a summary of results

## 📋 Available Commands

```bash
# Run the invoice extractor
npm start

# Test Mail.app connection
npm test

# Compile TypeScript to JavaScript
npm run build

# Run the extractor (alternative)
npm run extract
```

## 🔍 What the Script Does

### Searches For:
- Emails from the **previous month** (automatically calculated)
- Keywords: invoice, faktura, credit memo, receipt, bill, statement, etc.
- In both **subject** and **body** of emails

### Extracts:
- All email attachments (PDFs, images, documents)
- Emails without attachments (saved as .eml files)

### Organizes:
- Files saved to `invoices/YYYY-MM/` directory
- Named with: `{DATE}_{SENDER}_{SUBJECT}_{FILENAME}.{EXT}`
- Example: `2026-01-15_John_Doe_Invoice_12345.pdf`

## ⚙️ Configuration

Edit `mail-invoice-extractor.ts` to customize:

```typescript
const config: Config = {
  keywords: [
    'invoice',
    'faktura',
    'credit memo',
    // Add your keywords here
  ],
  outputBaseDir: 'invoices', // Change output folder
};
```

## 🎯 Example Usage

### Scenario: Extract January 2026 Invoices

Run on February 1st, 2026 or later:

```bash
npm start
```

Output:
```
[INFO] === Mail Invoice Extractor Started ===
[SUCCESS] Mail.app is accessible
[INFO] Processing emails from: 2026-01
[INFO] Date range: Wed Jan 01 2026 to Fri Jan 31 2026
[SUCCESS] Found 15 matching emails
[SUCCESS] Saved attachment: 2026-01-15_Vendor_Invoice.pdf
...
[SUCCESS] Total emails found: 15
[SUCCESS] Total attachments saved: 23
[SUCCESS] Output directory: invoices/2026-01
```

## 🐛 Troubleshooting

### "Mail.app is not accessible"
**Solution**: Grant Automation permissions (see Step 2 above)

### "Permission denied" errors
**Solution**: Grant Full Disk Access to your terminal

### No emails found
**Possible reasons**:
- No emails with invoice keywords in last month
- Emails are in a different mailbox (not inbox)
- Keywords don't match your emails

**Solution**: 
- Check Mail.app manually
- Add custom keywords to the config
- Modify script to search other mailboxes

### Script runs but no files saved
**Solution**:
- Check the `invoices/` directory
- Verify file permissions
- Look for error messages in the output

## 📚 Documentation

- **Quick Start**: See [QUICKSTART.md](QUICKSTART.md)
- **Full Documentation**: See [MAIL_EXTRACTOR_README.md](MAIL_EXTRACTOR_README.md)
- **Test Connection**: Run `npm test`

## 🔒 Privacy & Security

- The script only **reads** emails, never deletes or modifies them
- All processing happens locally on your Mac
- No data is sent to external servers
- Extracted files are saved to your local disk only

## 💡 Tips

1. **Run monthly**: Execute at the start of each month for the previous month
2. **Backup first**: Test with a small date range before processing everything
3. **Review results**: Check the `invoices/` folder after running
4. **Customize keywords**: Add industry-specific terms for better matching
5. **Automate**: Set up a cron job or LaunchAgent for automatic execution

## 🆘 Getting Help

If you encounter issues:

1. Run `npm test` to diagnose connection problems
2. Check macOS **Console.app** for detailed error logs
3. Verify Mail.app is running and configured
4. Review the [MAIL_EXTRACTOR_README.md](MAIL_EXTRACTOR_README.md) for detailed troubleshooting

## ✅ Checklist

Before running the script, ensure:

- [ ] Node.js is installed (v16+)
- [ ] Dependencies installed (`npm install`)
- [ ] Automation permissions granted
- [ ] Mail.app is configured with email accounts
- [ ] Test script passes (`npm test`)
- [ ] You have emails in your inbox from last month

---

**Ready to extract your invoices? Run `npm start` now!** 🎉

