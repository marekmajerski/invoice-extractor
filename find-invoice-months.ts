#!/usr/bin/env ts-node

/**
 * Find Invoice Months
 * This script quickly finds which months contain invoice emails
 */

import { execSync } from 'child_process';

console.log('=== Finding Months with Invoice Emails ===\n');
console.log('Searching your inbox for emails containing "invoice"...\n');

try {
  const script = `
    tell application "Mail"
      set monthCounts to {}
      set allMessages to messages of inbox
      set totalCount to count of allMessages
      
      log "Checking " & totalCount & " emails..."
      
      repeat with msg in allMessages
        set msgSubject to subject of msg
        set msgContent to content of msg
        
        -- Check if contains "invoice" (case-insensitive)
        if msgSubject contains "invoice" or msgContent contains "invoice" or msgSubject contains "Invoice" or msgContent contains "Invoice" then
          set msgDate to date received of msg
          set msgYear to year of msgDate as integer
          set msgMonth to month of msgDate as integer
          set monthKey to (msgYear as string) & "-" & text -2 thru -1 of ("0" & msgMonth)
          
          -- This is a simplified approach - just collect first 20 matches
          if (count of monthCounts) < 20 then
            set end of monthCounts to monthKey & " | " & (msgSubject as string)
          end if
        end if
      end repeat
      
      return monthCounts
    end tell
  `;
  
  console.log('This may take a minute...\n');
  
  const result = execSync(`osascript -e '${script.replace(/'/g, "'\\''")}'`, { 
    encoding: 'utf-8',
    maxBuffer: 10 * 1024 * 1024,
    timeout: 120000 // 2 minutes
  });
  
  const matches = result.trim().split(', ');
  
  if (matches.length === 0 || matches[0] === '') {
    console.log('❌ No emails containing "invoice" found in your inbox.');
    console.log('\nPossible reasons:');
    console.log('1. Invoices are in a different mailbox (not inbox)');
    console.log('2. Invoices use different keywords (try "bill", "receipt", etc.)');
    console.log('3. Invoices are in a subfolder');
    process.exit(0);
  }
  
  console.log(`✅ Found ${matches.length} invoice emails (showing first 20):\n`);
  
  // Group by month
  const monthMap: { [key: string]: number } = {};
  matches.forEach(match => {
    const month = match.split(' | ')[0];
    monthMap[month] = (monthMap[month] || 0) + 1;
  });
  
  console.log('Invoices by month:');
  Object.keys(monthMap).sort().reverse().forEach(month => {
    console.log(`  ${month}: ${monthMap[month]} email(s)`);
  });
  
  console.log('\nSample emails:');
  matches.slice(0, 10).forEach((match, i) => {
    const [month, subject] = match.split(' | ');
    console.log(`  ${i + 1}. [${month}] ${subject.substring(0, 60)}...`);
  });
  
  console.log('\n💡 To extract invoices from a specific month:');
  const latestMonth = Object.keys(monthMap).sort().reverse()[0];
  const [year, month] = latestMonth.split('-');
  const now = new Date();
  const targetDate = new Date(parseInt(year), parseInt(month) - 1);
  const monthsAgo = (now.getFullYear() - targetDate.getFullYear()) * 12 + (now.getMonth() - targetDate.getMonth());
  
  console.log(`   Latest invoices (${latestMonth}): npm start -- -${monthsAgo}`);
  console.log(`   Current month: npm start -- 0`);
  console.log(`   Previous month: npm start -- -1`);
  
} catch (error: any) {
  console.error('❌ Error searching for invoices:');
  console.error(error.message);
  
  if (error.message.includes('timeout')) {
    console.log('\n⚠️  Search timed out. You have a lot of emails!');
    console.log('Try searching manually in Mail.app to see which months have invoices.');
  }
}

console.log('\n=== Search Complete ===');

