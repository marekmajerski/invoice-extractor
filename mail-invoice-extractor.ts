#!/usr/bin/env ts-node

import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

// Configuration
interface Config {
  keywords: string[];
  outputBaseDir: string;
}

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
  ],
  outputBaseDir: path.join(os.homedir(), 'Desktop', 'invoices'),
};

// Email interface
interface Email {
  id: string;
  subject: string;
  sender: string;
  dateReceived: Date;
  content: string;
  attachmentCount: number;
}

// Logger utility
class Logger {
  static info(message: string): void {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`);
  }

  static error(message: string, error?: any): void {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`);
    if (error) {
      console.error(error);
    }
  }

  static success(message: string): void {
    console.log(`[SUCCESS] ${new Date().toISOString()} - ${message}`);
  }

  static warn(message: string): void {
    console.warn(`[WARN] ${new Date().toISOString()} - ${message}`);
  }
}

// Get date range for a specific month
// If monthOffset = 0, returns current month
// If monthOffset = -1, returns previous month
// If monthOffset = -2, returns 2 months ago, etc.
function getMonthRange(monthOffset: number = -1): { startDate: Date; endDate: Date; yearMonth: string } {
  const now = new Date();
  const targetDate = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);

  const firstDay = new Date(targetDate.getFullYear(), targetDate.getMonth(), 1);
  const lastDay = new Date(targetDate.getFullYear(), targetDate.getMonth() + 1, 0);

  const year = firstDay.getFullYear();
  const month = String(firstDay.getMonth() + 1).padStart(2, '0');

  return {
    startDate: firstDay,
    endDate: lastDay,
    yearMonth: `${year}-${month}`,
  };
}

// Backward compatibility
function getPreviousMonthRange(): { startDate: Date; endDate: Date; yearMonth: string } {
  return getMonthRange(-1);
}

// Sanitize filename
function sanitizeFilename(filename: string): string {
  return filename
    .replace(/[/\\?%*:|"<>]/g, '-')
    .replace(/\s+/g, '_')
    .substring(0, 200);
}

// Format date for filename
function formatDateForFilename(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Check if Mail.app is accessible
function checkMailAppAccess(): boolean {
  try {
    Logger.info('Checking Mail.app accessibility...');
    const script = `
      tell application "Mail"
        return name
      end tell
    `;
    execSync(`osascript -e '${script}'`, { encoding: 'utf-8' });
    Logger.success('Mail.app is accessible');
    return true;
  } catch (error) {
    Logger.error('Mail.app is not accessible. Please ensure Mail.app is installed and you have granted necessary permissions.', error);
    return false;
  }
}

// Create output directory
function createOutputDirectory(yearMonth: string): string {
  const outputDir = path.join(config.outputBaseDir, yearMonth);

  try {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
      Logger.success(`Created output directory: ${outputDir}`);
    } else {
      Logger.info(`Output directory already exists: ${outputDir}`);
    }
    return outputDir;
  } catch (error) {
    Logger.error(`Failed to create output directory: ${outputDir}`, error);
    throw error;
  }
}

// Build search query for AppleScript
function buildSearchQuery(keywords: string[]): string {
  return keywords.map(k => k.toLowerCase()).join('|');
}

// Search emails in Mail.app
function searchEmails(startDate: Date, endDate: Date, keywords: string[]): Email[] {
  try {
    Logger.info(`Searching for emails between ${startDate.toDateString()} and ${endDate.toDateString()}...`);
    Logger.info(`Keywords: ${keywords.join(', ')}`);

    // Extract date components for AppleScript
    const startYear = startDate.getFullYear();
    const startMonth = startDate.getMonth() + 1;
    const startDay = startDate.getDate();
    const endYear = endDate.getFullYear();
    const endMonth = endDate.getMonth() + 1;
    const endDay = endDate.getDate();

    // AppleScript to search emails
    const script = `
      set startYear to ${startYear}
      set startMonth to ${startMonth}
      set startDay to ${startDay}
      set endYear to ${endYear}
      set endMonth to ${endMonth}
      set endDay to ${endDay}
      set keywords to {"${keywords.join('", "')}"}
      set matchingEmails to {}

      tell application "Mail"
        set allMessages to messages of inbox

        repeat with msg in allMessages
          set msgDate to date received of msg
          set msgYear to year of msgDate
          set msgMonth to month of msgDate as integer
          set msgDay to day of msgDate

          -- Check if message is in date range
          set inRange to false
          if msgYear > startYear and msgYear < endYear then
            set inRange to true
          else if msgYear = startYear and msgYear = endYear then
            if msgMonth > startMonth and msgMonth < endMonth then
              set inRange to true
            else if msgMonth = startMonth and msgMonth = endMonth then
              if msgDay ≥ startDay and msgDay ≤ endDay then
                set inRange to true
              end if
            else if msgMonth = startMonth and msgDay ≥ startDay then
              set inRange to true
            else if msgMonth = endMonth and msgDay ≤ endDay then
              set inRange to true
            end if
          else if msgYear = startYear then
            if msgMonth > startMonth then
              set inRange to true
            else if msgMonth = startMonth and msgDay ≥ startDay then
              set inRange to true
            end if
          else if msgYear = endYear then
            if msgMonth < endMonth then
              set inRange to true
            else if msgMonth = endMonth and msgDay ≤ endDay then
              set inRange to true
            end if
          end if

          if inRange then
            set msgSubject to subject of msg
            set msgContent to content of msg
            set foundMatch to false

            -- Check if any keyword matches
            repeat with keyword in keywords
              if msgSubject contains keyword or msgContent contains keyword then
                set foundMatch to true
                exit repeat
              end if
            end repeat

            if foundMatch then
              set msgSender to sender of msg
              set msgId to id of msg
              set attachmentCount to count of mail attachments of msg

              set emailInfo to msgId & "|||" & msgSubject & "|||" & msgSender & "|||" & (msgDate as string) & "|||" & attachmentCount
              set end of matchingEmails to emailInfo
            end if
          end if
        end repeat

        return matchingEmails
      end tell
    `;

    // Execute AppleScript
    const result = execSync(`osascript -e '${script.replace(/'/g, "'\\''")}'`, {
      encoding: 'utf-8',
      maxBuffer: 10 * 1024 * 1024 // 10MB buffer
    });

    // Parse results
    const emails: Email[] = [];
    const lines = result.trim().split('\n');

    for (const line of lines) {
      if (!line.trim()) continue;

      const parts = line.split('|||');
      if (parts.length >= 5) {
        emails.push({
          id: parts[0].trim(),
          subject: parts[1].trim(),
          sender: parts[2].trim(),
          dateReceived: new Date(parts[3].trim()),
          content: '',
          attachmentCount: parseInt(parts[4].trim()) || 0,
        });
      }
    }

    Logger.success(`Found ${emails.length} matching emails`);
    return emails;
  } catch (error) {
    Logger.error('Failed to search emails', error);
    return [];
  }
}


// Extract attachments from a single email
function extractAttachments(email: Email, outputDir: string): number {
  try {
    if (email.attachmentCount === 0) {
      Logger.info(`No attachments for email: ${email.subject}`);
      return 0;
    }

    Logger.info(`Extracting ${email.attachmentCount} attachment(s) from: ${email.subject}`);

    const script = `
      tell application "Mail"
        set msg to message id "${email.id}"
        set attachmentList to {}

        repeat with att in mail attachments of msg
          set attName to name of att
          set end of attachmentList to attName
        end repeat

        return attachmentList
      end tell
    `;

    const result = execSync(`osascript -e '${script.replace(/'/g, "'\\''")}'`, {
      encoding: 'utf-8'
    });

    const attachmentNames = result.trim().split(', ');
    let savedCount = 0;

    for (let i = 0; i < attachmentNames.length; i++) {
      const attName = attachmentNames[i].trim();
      if (!attName) continue;

      // Create filename with sender, date, and original attachment name
      const datePart = formatDateForFilename(email.dateReceived);
      const senderPart = sanitizeFilename(email.sender.split('<')[0].trim());
      const subjectPart = sanitizeFilename(email.subject);
      const extension = path.extname(attName);
      const baseName = path.basename(attName, extension);

      const filename = `${datePart}_${senderPart}_${subjectPart}_${baseName}${extension}`;
      const outputPath = path.join(outputDir, filename);

      // Save attachment using AppleScript
      const saveScript = `
        tell application "Mail"
          set msg to message id "${email.id}"
          set att to mail attachment "${attName}" of msg
          save att in POSIX file "${outputPath}"
        end tell
      `;

      try {
        execSync(`osascript -e '${saveScript.replace(/'/g, "'\\''")}'`, {
          encoding: 'utf-8'
        });
        Logger.success(`Saved attachment: ${filename}`);
        savedCount++;
      } catch (error) {
        Logger.error(`Failed to save attachment: ${attName}`, error);
      }
    }

    return savedCount;
  } catch (error) {
    Logger.error(`Failed to extract attachments from email: ${email.subject}`, error);
    return 0;
  }
}

// Export email as EML file if no attachments
function exportEmailAsEML(email: Email, outputDir: string): boolean {
  try {
    Logger.info(`Exporting email as EML: ${email.subject}`);

    const datePart = formatDateForFilename(email.dateReceived);
    const senderPart = sanitizeFilename(email.sender.split('<')[0].trim());
    const subjectPart = sanitizeFilename(email.subject);
    const filename = `${datePart}_${senderPart}_${subjectPart}.eml`;
    const outputPath = path.join(outputDir, filename);

    // AppleScript to export email
    const script = `
      tell application "Mail"
        set msg to message id "${email.id}"
        set msgSource to source of msg

        set fileRef to open for access POSIX file "${outputPath}" with write permission
        write msgSource to fileRef
        close access fileRef
      end tell
    `;

    execSync(`osascript -e '${script.replace(/'/g, "'\\''")}'`, {
      encoding: 'utf-8'
    });

    Logger.success(`Exported email: ${filename}`);
    return true;
  } catch (error) {
    Logger.error(`Failed to export email: ${email.subject}`, error);
    return false;
  }
}

// Main function
async function main(): Promise<void> {
  try {
    Logger.info('=== Mail Invoice Extractor Started ===');

    // Check Mail.app access
    if (!checkMailAppAccess()) {
      Logger.error('Cannot proceed without Mail.app access');
      process.exit(1);
    }

    // Get previous month range
    // Check for command line argument to specify month offset
    // Usage: npm start -- 0 (current month), npm start -- -1 (previous month), etc.
    const monthOffset = process.argv[2] ? parseInt(process.argv[2]) : 0;
    const monthName = monthOffset === 0 ? 'current month' :
                      monthOffset === -1 ? 'previous month' :
                      `${Math.abs(monthOffset)} months ago`;

    const { startDate, endDate, yearMonth } = getMonthRange(monthOffset);
    Logger.info(`Processing emails from: ${yearMonth} (${monthName})`);
    Logger.info(`Date range: ${startDate.toDateString()} to ${endDate.toDateString()}`);

    // Create output directory
    const outputDir = createOutputDirectory(yearMonth);

    // Search for emails
    const emails = searchEmails(startDate, endDate, config.keywords);

    if (emails.length === 0) {
      Logger.warn('No matching emails found in this date range');
      Logger.info(`💡 Tip: To search a different month, run: npm start -- OFFSET`);
      Logger.info(`   Examples:`);
      Logger.info(`   - Current month: npm start -- 0`);
      Logger.info(`   - Previous month: npm start -- -1`);
      Logger.info(`   - 2 months ago: npm start -- -2`);
      Logger.info('=== Mail Invoice Extractor Completed ===');
      return;
    }

    // Process each email
    let totalAttachmentsSaved = 0;
    let totalEmailsExported = 0;

    for (const email of emails) {
      Logger.info(`\nProcessing email: ${email.subject}`);
      Logger.info(`From: ${email.sender}`);
      Logger.info(`Date: ${email.dateReceived.toDateString()}`);

      if (email.attachmentCount > 0) {
        const savedCount = extractAttachments(email, outputDir);
        totalAttachmentsSaved += savedCount;
      } else {
        // Export email as EML if no attachments
        if (exportEmailAsEML(email, outputDir)) {
          totalEmailsExported++;
        }
      }
    }

    // Summary
    Logger.info('\n=== Summary ===');
    Logger.success(`Total emails found: ${emails.length}`);
    Logger.success(`Total attachments saved: ${totalAttachmentsSaved}`);
    Logger.success(`Total emails exported: ${totalEmailsExported}`);
    Logger.success(`Output directory: ${outputDir}`);
    Logger.info('=== Mail Invoice Extractor Completed ===');

  } catch (error) {
    Logger.error('Fatal error in main function', error);
    process.exit(1);
  }
}

// Run the script
main().catch((error) => {
  Logger.error('Unhandled error', error);
  process.exit(1);
});


