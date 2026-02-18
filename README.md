# 📧 Mail Invoice Extractor

A TypeScript script that automatically searches macOS Mail.app for invoice-related emails from the previous month and extracts their attachments or exports the emails themselves.

![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Node](https://img.shields.io/badge/Node.js-16%2B-green)
![macOS](https://img.shields.io/badge/macOS-10.15%2B-lightgrey)
![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

- 🔍 **Smart Search** - Automatically finds emails with invoice-related keywords
- 📅 **Automatic Date Range** - Processes emails from the previous month
- 📎 **Attachment Extraction** - Saves all attachments (PDFs, images, documents)
- 📧 **Email Export** - Exports emails without attachments as .eml files
- 📁 **Organized Storage** - Files saved to `invoices/YYYY-MM/` directory structure
- 🏷️ **Smart Naming** - Files named with date, sender, subject, and original filename
- 📊 **Detailed Logging** - Comprehensive progress and error reporting
- ✅ **Error Handling** - Graceful handling of permissions and missing emails
- 🌍 **Multi-language** - Supports English and Polish keywords (easily extensible)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/marekmajerski/invoice-extractor.git
cd invoice-extractor

# Install dependencies
npm install

# Test Mail.app connection
npm test

# Run the extractor
npm start
```

## 📋 Prerequisites

- macOS 10.15 or higher
- Node.js 16 or higher
- Mail.app configured with email accounts
- TypeScript and ts-node (installed via npm)

## ⚙️ macOS Permissions

**Critical**: You must grant Automation permissions for the script to access Mail.app.

### Automatic Setup (Recommended)
1. Run `npm test`
2. Click **OK** when macOS prompts you to allow access

### Manual Setup
1. Open **System Preferences** → **Security & Privacy** → **Privacy** → **Automation**
2. Find your terminal app (Terminal.app, iTerm2, VS Code, etc.)
3. Check the box next to **Mail**

### Optional: Full Disk Access
For better file system access:
1. Go to **Security & Privacy** → **Privacy** → **Full Disk Access**
2. Add your terminal application

## 📖 Usage

### Two Ways to Use

#### Option 1: TypeScript Script (Recommended for developers)

```bash
# Extract invoices from current month (default)
npm start

# Extract from previous month
npm start -- -1

# Extract from 2 months ago
npm start -- -2
```

This will:
1. Search your Mail.app inbox for emails from the specified month
2. Look for invoice-related keywords in subject or body
3. Extract all attachments or export emails as .eml files
4. Save everything to `~/Desktop/invoices/YYYY-MM/` folder
5. Display a summary of results

#### Option 2: macOS Shortcuts (No coding required)

For non-technical users, we provide ready-to-use macOS Shortcuts:

1. **No installation required** - Uses built-in Shortcuts.app
2. **Visual interface** - No command line needed
3. **Easy automation** - Schedule monthly runs with a few clicks

See **[SHORTCUTS_GUIDE.md](SHORTCUTS_GUIDE.md)** for complete instructions.

#### Option 3: TypeScript via Shortcuts (Best of both worlds)

Run the powerful TypeScript script with Shortcuts.app convenience:

1. **Full TypeScript features** - Better performance, more functionality
2. **Shortcuts convenience** - Menu bar access, keyboard shortcuts, automation
3. **Easy to set up** - Just add a "Run Shell Script" action

See **[SHORTCUTS_RUN_TYPESCRIPT.md](SHORTCUTS_RUN_TYPESCRIPT.md)** for setup guide.

### Available Commands

```bash
npm start      # Run the invoice extractor
npm test       # Test Mail.app connection
npm run build  # Compile TypeScript to JavaScript
npm run extract # Alternative to npm start
```

## 🔍 Supported Keywords

The script searches for these keywords (case-insensitive):

- **English**: invoice, credit memo, credit note, receipt, bill, statement, payment
- **Polish**: faktura, rachunek, paragon

You can easily add more keywords by editing the configuration.

## 📁 Output Structure

```
invoices/
└── 2026-01/
    ├── 2026-01-15_John_Doe_Invoice_12345.pdf
    ├── 2026-01-20_Acme_Corp_Monthly_Statement.pdf
    └── 2026-01-25_Supplier_XYZ_Credit_Note.eml
```

### File Naming Convention

Files are named using this pattern:
```
{DATE}_{SENDER}_{SUBJECT}_{ORIGINAL_FILENAME}.{EXT}
```

Example:
```
2026-01-15_John_Doe_Invoice_for_Services_invoice_12345.pdf
```

## 🔧 Configuration

Edit the `config` object in `mail-invoice-extractor.ts`:

```typescript
const config: Config = {
  keywords: [
    'invoice',
    'faktura',
    'credit memo',
    // Add your own keywords here
  ],
  outputBaseDir: 'invoices', // Change output directory
};
```

## 📊 Example Output

```
[INFO] === Mail Invoice Extractor Started ===
[SUCCESS] Mail.app is accessible
[INFO] Processing emails from: 2026-01
[INFO] Date range: Wed Jan 01 2026 to Fri Jan 31 2026
[SUCCESS] Created output directory: invoices/2026-01
[SUCCESS] Found 15 matching emails

[INFO] Processing email: Invoice #12345 - January Services
[INFO] From: John Doe <john@example.com>
[INFO] Date: Wed Jan 15 2026
[SUCCESS] Saved attachment: 2026-01-15_John_Doe_Invoice_#12345_invoice.pdf

...

[INFO] === Summary ===
[SUCCESS] Total emails found: 15
[SUCCESS] Total attachments saved: 23
[SUCCESS] Total emails exported: 2
[SUCCESS] Output directory: invoices/2026-01
[INFO] === Mail Invoice Extractor Completed ===
```

## 📚 Documentation

### For TypeScript Users
- **[Quick Start Guide](QUICKSTART.md)** - Get started in 3 steps
- **[Setup Instructions](SETUP_INSTRUCTIONS.md)** - Detailed installation guide
- **[Full Documentation](MAIL_EXTRACTOR_README.md)** - Complete reference
- **[Examples](EXAMPLES.md)** - Customization and advanced usage examples

### For Shortcuts.app Users (No Coding)
- **[Shortcuts Guide](SHORTCUTS_GUIDE.md)** - Complete guide for macOS Shortcuts
- **[Step-by-Step Tutorial](SHORTCUTS_STEP_BY_STEP.md)** - Detailed walkthrough
- **[AppleScript Files](applescripts/)** - Ready-to-use scripts
- **[Run TypeScript via Shortcuts](SHORTCUTS_RUN_TYPESCRIPT.md)** - Best of both worlds

## 🐛 Troubleshooting

### "Mail.app is not accessible"
**Solution**: Grant Automation permissions (see macOS Permissions section)

### "Permission denied" when saving files
**Solution**: Grant Full Disk Access to your terminal app

### No emails found
**Possible causes**:
- No emails match the keywords in the previous month
- Emails are in a different mailbox (script only searches inbox by default)

**Solution**: Check your Mail.app inbox manually or modify the script to search other mailboxes

## 🔒 Privacy & Security

- ✅ All processing happens locally on your Mac
- ✅ No data sent to external servers
- ✅ Only reads emails (never deletes or modifies)
- ✅ Files saved to your local disk only

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with TypeScript and Node.js
- Uses macOS AppleScript for Mail.app integration
- Inspired by the need to automate invoice collection for accounting

## 📞 Support

If you encounter issues:
1. Run `npm test` to diagnose connection problems
2. Check macOS **Console.app** for detailed error logs
3. Review the [troubleshooting guide](MAIL_EXTRACTOR_README.md#troubleshooting)
4. Open an issue on GitHub

---

**Made with ❤️ for automating invoice management on macOS**

