# Mail Invoice Extractor

A TypeScript script that automatically searches macOS Mail.app for invoice-related emails from the previous month and extracts their attachments or exports the emails themselves.

## Features

- 🔍 **Smart Search**: Searches for emails containing invoice-related keywords in subject or body
- 📅 **Automatic Date Range**: Automatically processes emails from the previous month
- 📎 **Attachment Extraction**: Saves all attachments (PDFs, images, etc.) with organized naming
- 📧 **Email Export**: Exports emails without attachments as .eml files
- 📁 **Organized Storage**: Saves files to `invoices/YYYY-MM/` directory structure
- 🏷️ **Smart Naming**: Files named with date, sender, subject, and original filename
- 📊 **Detailed Logging**: Comprehensive progress and error logging
- ✅ **Error Handling**: Graceful handling of missing permissions or emails

## Supported Keywords

The script searches for these keywords (case-insensitive):
- invoice
- faktura (Polish)
- credit memo
- credit note
- receipt
- bill
- statement
- payment
- rachunek (Polish)
- paragon (Polish)

## Prerequisites

- macOS (tested on macOS 10.15+)
- Node.js (v16 or higher)
- Mail.app configured with email accounts
- TypeScript and ts-node

## Installation

1. **Install dependencies**:
```bash
npm install
```

This will install:
- `typescript` - TypeScript compiler
- `ts-node` - TypeScript execution engine
- `@types/node` - Node.js type definitions

## macOS Permissions

### Required Permissions

The script requires the following macOS permissions:

1. **Automation Permission** (Critical):
   - Go to **System Preferences** → **Security & Privacy** → **Privacy** → **Automation**
   - Allow your terminal app (Terminal.app, iTerm2, etc.) to control **Mail**
   - If prompted, click "OK" when the script first runs

2. **Full Disk Access** (Recommended):
   - Go to **System Preferences** → **Security & Privacy** → **Privacy** → **Full Disk Access**
   - Add your terminal application to the list
   - This ensures the script can save files without issues

### Granting Permissions

When you first run the script, macOS may prompt you with:
> "Terminal.app would like to control Mail.app"

Click **OK** to grant permission.

If you don't see the prompt or get permission errors:
1. Open **System Preferences**
2. Go to **Security & Privacy** → **Privacy**
3. Select **Automation** from the left sidebar
4. Find your terminal app and check the box next to **Mail**

## Usage

### Run with ts-node (Recommended)

```bash
npm start
```

Or directly:

```bash
ts-node mail-invoice-extractor.ts
```

### Compile and Run

```bash
# Compile TypeScript to JavaScript
npm run build

# Run the compiled JavaScript
node mail-invoice-extractor.js
```

### Make Executable

```bash
# Make the script executable
chmod +x mail-invoice-extractor.ts

# Run directly
./mail-invoice-extractor.ts
```

## Output

### Directory Structure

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

- **DATE**: Email received date (YYYY-MM-DD)
- **SENDER**: Email sender name (sanitized)
- **SUBJECT**: Email subject (sanitized, truncated to 200 chars)
- **ORIGINAL_FILENAME**: Original attachment name (for attachments)
- **EXT**: File extension (.pdf, .png, .eml, etc.)

## Configuration

You can customize the script by editing the `config` object in `mail-invoice-extractor.ts`:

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

## Logging

The script provides detailed logging:

- `[INFO]` - General information and progress
- `[SUCCESS]` - Successful operations
- `[WARN]` - Warnings (e.g., no emails found)
- `[ERROR]` - Errors with details

Example output:
```
[INFO] 2026-02-18T10:30:00.000Z - === Mail Invoice Extractor Started ===
[INFO] 2026-02-18T10:30:00.100Z - Checking Mail.app accessibility...
[SUCCESS] 2026-02-18T10:30:00.200Z - Mail.app is accessible
[INFO] 2026-02-18T10:30:00.300Z - Processing emails from: 2026-01
[SUCCESS] 2026-02-18T10:30:05.000Z - Found 15 matching emails
[SUCCESS] 2026-02-18T10:30:10.000Z - Saved attachment: 2026-01-15_John_Doe_invoice.pdf
...
[SUCCESS] 2026-02-18T10:30:30.000Z - Total emails found: 15
[SUCCESS] 2026-02-18T10:30:30.000Z - Total attachments saved: 23
```

## Troubleshooting

### "Mail.app is not accessible"

**Solution**: Grant Automation permissions (see macOS Permissions section above)

### "Permission denied" when saving files

**Solution**: 
- Grant Full Disk Access to your terminal app
- Ensure the output directory is writable
- Try running from your home directory

### No emails found

**Possible causes**:
- No emails match the keywords in the previous month
- Emails are in a different mailbox (script only searches inbox)
- Date range issue

**Solution**: 
- Check your Mail.app inbox manually
- Verify emails contain the keywords
- Modify the script to search other mailboxes

### AppleScript errors

**Solution**:
- Ensure Mail.app is running
- Try restarting Mail.app
- Check macOS Console.app for detailed error messages

## Limitations

- Only searches the **Inbox** mailbox (can be modified in the script)
- Requires Mail.app to be configured and accessible
- Large attachments may take time to save
- AppleScript execution can be slow for large mailboxes

## Advanced Usage

### Search All Mailboxes

Modify the AppleScript in the `searchEmails` function to search all mailboxes:

```typescript
// Change this line:
set allMessages to messages of inbox

// To this:
set allMessages to every message of every mailbox
```

### Custom Date Range

Modify the `getPreviousMonthRange` function to use a custom date range.

## License

MIT

## Support

For issues or questions, please check:
- macOS Console.app for detailed error logs
- Mail.app accessibility settings
- Terminal automation permissions

