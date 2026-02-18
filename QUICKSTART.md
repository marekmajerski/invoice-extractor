# Quick Start Guide - Mail Invoice Extractor

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Grant macOS Permissions

**Important**: Before running the script, you need to grant permissions:

1. Open **System Preferences** (or **System Settings** on macOS 13+)
2. Go to **Security & Privacy** → **Privacy** → **Automation**
3. Find your terminal app (Terminal, iTerm2, etc.)
4. Check the box next to **Mail**

Alternatively, just run the script and click **OK** when macOS prompts you.

### Step 3: Run the Script

```bash
npm start
```

That's it! The script will:
- Search your Mail.app inbox for invoice-related emails from last month
- Extract all attachments (PDFs, images, etc.)
- Save them to `invoices/YYYY-MM/` folder
- Show you a summary of what was found

## 📋 Example Output

```
[INFO] === Mail Invoice Extractor Started ===
[SUCCESS] Mail.app is accessible
[INFO] Processing emails from: 2026-01
[INFO] Date range: Wed Jan 01 2026 to Fri Jan 31 2026
[SUCCESS] Created output directory: invoices/2026-01
[SUCCESS] Found 12 matching emails

[INFO] Processing email: Invoice #12345 - January Services
[INFO] From: John Doe <john@example.com>
[INFO] Date: Wed Jan 15 2026
[SUCCESS] Saved attachment: 2026-01-15_John_Doe_Invoice_#12345_invoice.pdf

...

[INFO] === Summary ===
[SUCCESS] Total emails found: 12
[SUCCESS] Total attachments saved: 18
[SUCCESS] Total emails exported: 2
[SUCCESS] Output directory: invoices/2026-01
[INFO] === Mail Invoice Extractor Completed ===
```

## 🔧 Customization

### Add More Keywords

Edit `mail-invoice-extractor.ts` and add keywords to the config:

```typescript
const config: Config = {
  keywords: [
    'invoice',
    'faktura',
    'receipt',
    'your-custom-keyword', // Add here
  ],
  outputBaseDir: 'invoices',
};
```

### Change Output Directory

```typescript
const config: Config = {
  keywords: [...],
  outputBaseDir: 'my-invoices', // Change here
};
```

## ❓ Common Issues

### "Mail.app is not accessible"
→ Grant Automation permissions (see Step 2 above)

### "No matching emails found"
→ Check if you have emails with invoice keywords in your inbox from last month

### Permission errors when saving files
→ Grant Full Disk Access to your terminal app in System Preferences

## 📚 More Information

See [MAIL_EXTRACTOR_README.md](MAIL_EXTRACTOR_README.md) for:
- Detailed documentation
- Advanced usage
- Troubleshooting
- Configuration options
- File naming conventions

## 🎯 What Gets Extracted?

The script searches for emails containing these keywords:
- invoice, faktura (Polish)
- credit memo, credit note
- receipt, bill, statement
- payment, rachunek, paragon

And saves:
- ✅ All PDF attachments
- ✅ All image attachments (PNG, JPG, etc.)
- ✅ Any other file attachments
- ✅ Emails without attachments (as .eml files)

## 📁 Where Are Files Saved?

```
invoices/
└── 2026-01/
    ├── 2026-01-15_John_Doe_Invoice_12345.pdf
    ├── 2026-01-20_Acme_Corp_Statement.pdf
    └── 2026-01-25_Supplier_Credit_Note.eml
```

Files are named with:
- Date received
- Sender name
- Email subject
- Original filename (for attachments)

## 🔄 Running Monthly

You can run this script at the beginning of each month to extract the previous month's invoices:

```bash
# Run on the 1st of each month
npm start
```

Consider setting up a cron job or macOS LaunchAgent for automatic execution.

## 💡 Tips

1. **Test First**: Run the script to see what it finds before processing
2. **Backup**: The script doesn't delete emails, only copies attachments
3. **Review**: Check the `invoices/` folder after running
4. **Customize**: Add your own keywords for better matching
5. **Organize**: Files are automatically organized by month

## 🆘 Need Help?

1. Check the detailed [README](MAIL_EXTRACTOR_README.md)
2. Look at macOS Console.app for error details
3. Verify Mail.app is running and configured
4. Ensure you have emails in your inbox from last month

---

**Ready to extract your invoices? Run `npm start` now!** 🎉

