#!/usr/bin/env ts-node

/**
 * Debug Date Handling
 * This script tests how AppleScript handles dates
 */

import { execSync } from 'child_process';

console.log('=== Debugging AppleScript Date Handling ===\n');

// Test 1: Check how AppleScript parses dates
console.log('Test 1: How AppleScript creates dates from strings...');
try {
  const script1 = `
    set startDate to date "2026-01-01"
    set endDate to date "2026-01-31"
    return "Start: " & (startDate as string) & " | End: " & (endDate as string)
  `;
  const result1 = execSync(`osascript -e '${script1}'`, { encoding: 'utf-8' });
  console.log(`Result: ${result1.trim()}\n`);
} catch (error: any) {
  console.log(`❌ Error: ${error.message}\n`);
}

// Test 2: Get a sample email date from January
console.log('Test 2: Getting sample email dates from January...');
try {
  const script2 = `
    tell application "Mail"
      set sampleDates to {}
      set allMessages to messages of inbox
      set foundCount to 0
      
      repeat with msg in allMessages
        if foundCount ≥ 5 then exit repeat
        
        set msgDate to date received of msg
        set msgYear to year of msgDate
        set msgMonth to month of msgDate as integer
        
        if msgYear = 2026 and msgMonth = 1 then
          set msgSubject to subject of msg
          set dateInfo to (msgDate as string) & " | " & msgSubject
          set end of sampleDates to dateInfo
          set foundCount to foundCount + 1
        end if
      end repeat
      
      if foundCount = 0 then
        return "No emails found from January 2026"
      else
        return sampleDates
      end if
    end tell
  `;
  const result2 = execSync(`osascript -e '${script2.replace(/'/g, "'\\''")}'`, { 
    encoding: 'utf-8',
    maxBuffer: 10 * 1024 * 1024,
    timeout: 60000
  });
  console.log(`Result:\n${result2.trim()}\n`);
} catch (error: any) {
  console.log(`❌ Error: ${error.message}\n`);
}

// Test 3: Search for "invoice" in January without date string parsing
console.log('Test 3: Searching for "invoice" in January 2026...');
try {
  const script3 = `
    tell application "Mail"
      set matchCount to 0
      set allMessages to messages of inbox
      
      repeat with msg in allMessages
        set msgDate to date received of msg
        set msgYear to year of msgDate
        set msgMonth to month of msgDate as integer
        
        if msgYear = 2026 and msgMonth = 1 then
          set msgSubject to subject of msg
          set msgContent to content of msg
          
          if msgSubject contains "invoice" or msgContent contains "invoice" or msgSubject contains "Invoice" then
            set matchCount to matchCount + 1
          end if
        end if
      end repeat
      
      return matchCount
    end tell
  `;
  const result3 = execSync(`osascript -e '${script3.replace(/'/g, "'\\''")}'`, { 
    encoding: 'utf-8',
    maxBuffer: 10 * 1024 * 1024,
    timeout: 120000
  });
  console.log(`✅ Found ${result3.trim()} emails with "invoice" in January 2026\n`);
} catch (error: any) {
  console.log(`❌ Error: ${error.message}\n`);
}

// Test 4: Search for "faktura" in January
console.log('Test 4: Searching for "faktura" in January 2026...');
try {
  const script4 = `
    tell application "Mail"
      set matchCount to 0
      set allMessages to messages of inbox
      
      repeat with msg in allMessages
        set msgDate to date received of msg
        set msgYear to year of msgDate
        set msgMonth to month of msgDate as integer
        
        if msgYear = 2026 and msgMonth = 1 then
          set msgSubject to subject of msg
          set msgContent to content of msg
          
          if msgSubject contains "faktura" or msgContent contains "faktura" or msgSubject contains "Faktura" then
            set matchCount to matchCount + 1
          end if
        end if
      end repeat
      
      return matchCount
    end tell
  `;
  const result4 = execSync(`osascript -e '${script4.replace(/'/g, "'\\''")}'`, { 
    encoding: 'utf-8',
    maxBuffer: 10 * 1024 * 1024,
    timeout: 120000
  });
  console.log(`✅ Found ${result4.trim()} emails with "faktura" in January 2026\n`);
} catch (error: any) {
  console.log(`❌ Error: ${error.message}\n`);
}

console.log('=== Debug Complete ===');
console.log('\nThis will help identify if the issue is:');
console.log('1. Date string parsing (Test 1)');
console.log('2. No emails in January (Test 2)');
console.log('3. Keyword matching (Tests 3 & 4)');

