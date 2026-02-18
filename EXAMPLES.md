# Usage Examples - Mail Invoice Extractor

## Basic Usage

### Extract Last Month's Invoices

```bash
npm start
```

This will automatically:
- Calculate the previous month
- Search for invoice-related emails
- Extract all attachments
- Save to `invoices/YYYY-MM/` folder

## Advanced Customization

### Example 1: Add Custom Keywords

Edit `mail-invoice-extractor.ts`:

```typescript
const config: Config = {
  keywords: [
    'invoice',
    'faktura',
    'credit memo',
    'credit note',
    'receipt',
    'bill',
    'statement',
    'payment',
    'rachunek',
    'paragon',
    // Add your custom keywords:
    'purchase order',
    'PO',
    'quote',
    'estimate',
    'proforma',
  ],
  outputBaseDir: 'invoices',
};
```

### Example 2: Change Output Directory

```typescript
const config: Config = {
  keywords: [...],
  outputBaseDir: 'financial-documents', // Changed from 'invoices'
};
```

Files will be saved to: `financial-documents/YYYY-MM/`

### Example 3: Search All Mailboxes (Not Just Inbox)

Modify the `searchEmails` function around line 130:

**Before:**
```typescript
set allMessages to messages of inbox
```

**After:**
```typescript
set allMessages to every message of every mailbox
```

**Warning**: This will be slower for large mailboxes!

### Example 4: Search Specific Mailbox

```typescript
// Search only in "Work" mailbox
set allMessages to messages of mailbox "Work"

// Search in a nested mailbox
set allMessages to messages of mailbox "Clients/Invoices"
```

### Example 5: Custom Date Range

Modify the `getPreviousMonthRange` function:

```typescript
// Search last 3 months instead of just last month
function getLastThreeMonthsRange(): { startDate: Date; endDate: Date; yearMonth: string } {
  const now = new Date();
  const endDate = new Date(now.getFullYear(), now.getMonth(), 0); // Last day of previous month
  const startDate = new Date(now.getFullYear(), now.getMonth() - 3, 1); // 3 months ago
  
  const year = startDate.getFullYear();
  const month = String(startDate.getMonth() + 1).padStart(2, '0');
  
  return {
    startDate,
    endDate,
    yearMonth: `${year}-${month}_to_${endDate.getFullYear()}-${String(endDate.getMonth() + 1).padStart(2, '0')}`,
  };
}
```

### Example 6: Filter by Sender

Add sender filtering to the AppleScript in `searchEmails`:

```typescript
const script = `
  set startDate to date "${startDateStr}"
  set endDate to date "${endDateStr}"
  set keywords to {"${keywords.join('", "')}"}
  set allowedSenders to {"vendor@example.com", "billing@company.com"}
  set matchingEmails to {}
  
  tell application "Mail"
    set allMessages to messages of inbox
    
    repeat with msg in allMessages
      set msgDate to date received of msg
      set msgSender to sender of msg
      
      -- Check if sender is in allowed list
      set senderAllowed to false
      repeat with allowedSender in allowedSenders
        if msgSender contains allowedSender then
          set senderAllowed to true
          exit repeat
        end if
      end repeat
      
      if senderAllowed and msgDate ≥ startDate and msgDate ≤ endDate then
        -- Rest of the logic...
      end if
    end repeat
  end tell
`;
```

### Example 7: Only Extract PDFs

Modify the `extractAttachments` function to filter by extension:

```typescript
for (let i = 0; i < attachmentNames.length; i++) {
  const attName = attachmentNames[i].trim();
  if (!attName) continue;
  
  // Only process PDF files
  const extension = path.extname(attName).toLowerCase();
  if (extension !== '.pdf') {
    Logger.info(`Skipping non-PDF attachment: ${attName}`);
    continue;
  }
  
  // Rest of the extraction logic...
}
```

### Example 8: Organize by Sender

Create subdirectories for each sender:

```typescript
function extractAttachments(email: Email, outputDir: string): number {
  // Create sender-specific subdirectory
  const senderPart = sanitizeFilename(email.sender.split('<')[0].trim());
  const senderDir = path.join(outputDir, senderPart);
  
  if (!fs.existsSync(senderDir)) {
    fs.mkdirSync(senderDir, { recursive: true });
  }
  
  // Use senderDir instead of outputDir for saving files
  // ...
}
```

Result:
```
invoices/2026-01/
├── John_Doe/
│   ├── 2026-01-15_invoice.pdf
│   └── 2026-01-20_receipt.pdf
└── Acme_Corp/
    └── 2026-01-18_statement.pdf
```

## Automation Examples

### Example 9: Run Monthly with Cron

Create a cron job to run on the 1st of each month:

```bash
# Edit crontab
crontab -e

# Add this line (runs at 9 AM on the 1st of each month)
0 9 1 * * cd /Users/yourusername && /usr/local/bin/npm start >> /tmp/invoice-extractor.log 2>&1
```

### Example 10: macOS LaunchAgent

Create `~/Library/LaunchAgents/com.invoiceextractor.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.invoiceextractor</string>
    <key>ProgramArguments</key>
    <array>
        <string>/usr/local/bin/npm</string>
        <string>start</string>
    </array>
    <key>WorkingDirectory</key>
    <string>/Users/yourusername</string>
    <key>StartCalendarInterval</key>
    <dict>
        <key>Day</key>
        <integer>1</integer>
        <key>Hour</key>
        <integer>9</integer>
        <key>Minute</key>
        <integer>0</integer>
    </dict>
    <key>StandardOutPath</key>
    <string>/tmp/invoice-extractor.log</string>
    <key>StandardErrorPath</key>
    <string>/tmp/invoice-extractor-error.log</string>
</dict>
</plist>
```

Load it:
```bash
launchctl load ~/Library/LaunchAgents/com.invoiceextractor.plist
```

## Testing Examples

### Example 11: Dry Run Mode

Add a dry-run mode that doesn't save files:

```typescript
const config: Config = {
  keywords: [...],
  outputBaseDir: 'invoices',
  dryRun: true, // Add this
};

// In extractAttachments function:
if (config.dryRun) {
  Logger.info(`[DRY RUN] Would save: ${filename}`);
  savedCount++;
  continue;
}
```

### Example 12: Verbose Logging

Add more detailed logging:

```typescript
class Logger {
  static verbose: boolean = true; // Add this
  
  static debug(message: string): void {
    if (this.verbose) {
      console.log(`[DEBUG] ${new Date().toISOString()} - ${message}`);
    }
  }
}

// Use it:
Logger.debug(`Processing email ID: ${email.id}`);
Logger.debug(`Attachment count: ${email.attachmentCount}`);
```

## Real-World Scenarios

### Scenario 1: Freelancer Invoice Collection

```typescript
const config: Config = {
  keywords: [
    'invoice',
    'payment',
    'freelance',
    'contract',
    'project',
  ],
  outputBaseDir: 'client-invoices',
};
```

### Scenario 2: Business Expense Tracking

```typescript
const config: Config = {
  keywords: [
    'receipt',
    'expense',
    'reimbursement',
    'purchase',
    'order confirmation',
  ],
  outputBaseDir: 'expenses',
};
```

### Scenario 3: Tax Document Collection

```typescript
const config: Config = {
  keywords: [
    'tax',
    'W-2',
    '1099',
    'tax document',
    'annual statement',
    'year-end',
  ],
  outputBaseDir: 'tax-documents',
};
```

---

**Need more examples?** Check the [MAIL_EXTRACTOR_README.md](MAIL_EXTRACTOR_README.md) for detailed documentation!

