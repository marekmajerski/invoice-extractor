#!/usr/bin/env ts-node

/**
 * Test Search Script
 * This script helps debug why emails aren't being found
 */

import { execSync } from 'child_process';

console.log('=== Testing Mail.app Search ===\n');

// Test 1: Check total inbox count
console.log('Test 1: Checking total inbox messages...');
try {
  const script1 = `
    tell application "Mail"
      return count of messages of inbox
    end tell
  `;
  const result1 = execSync(`osascript -e '${script1}'`, { encoding: 'utf-8' });
  console.log(`✅ Total inbox messages: ${result1.trim()}\n`);
} catch (error) {
  console.log('❌ Failed to count inbox messages\n');
}

// Test 2: Search for "invoice" (case-insensitive, all time)
console.log('Test 2: Searching for "invoice" in all emails...');
try {
  const script2 = `
    tell application "Mail"
      set matchCount to 0
      set allMessages to messages of inbox
      
      repeat with msg in allMessages
        set msgSubject to subject of msg
        set msgContent to content of msg
        
        if msgSubject contains "invoice" or msgContent contains "invoice" then
          set matchCount to matchCount + 1
        end if
      end repeat
      
      return matchCount
    end tell
  `;
  const result2 = execSync(`osascript -e '${script2.replace(/'/g, "'\\''")}'`, { 
    encoding: 'utf-8',
    maxBuffer: 10 * 1024 * 1024
  });
  console.log(`✅ Found ${result2.trim()} emails containing "invoice"\n`);
} catch (error) {
  console.log('❌ Failed to search for invoice\n');
  console.error(error);
}

// Test 3: Get sample of recent emails with "invoice"
console.log('Test 3: Getting sample of recent invoice emails...');
try {
  const script3 = `
    tell application "Mail"
      set sampleEmails to {}
      set allMessages to messages of inbox
      set foundCount to 0
      
      repeat with msg in allMessages
        if foundCount ≥ 5 then exit repeat
        
        set msgSubject to subject of msg
        set msgContent to content of msg
        
        if msgSubject contains "invoice" or msgContent contains "invoice" then
          set msgDate to date received of msg
          set emailInfo to (msgSubject as string) & " | " & (msgDate as string)
          set end of sampleEmails to emailInfo
          set foundCount to foundCount + 1
        end if
      end repeat
      
      return sampleEmails
    end tell
  `;
  const result3 = execSync(`osascript -e '${script3.replace(/'/g, "'\\''")}'`, { 
    encoding: 'utf-8',
    maxBuffer: 10 * 1024 * 1024
  });
  
  console.log('Sample emails found:');
  const samples = result3.trim().split(', ');
  samples.forEach((sample, i) => {
    console.log(`  ${i + 1}. ${sample}`);
  });
  console.log();
} catch (error) {
  console.log('❌ Failed to get sample emails\n');
  console.error(error);
}

// Test 4: Check date range for January 2026
console.log('Test 4: Checking emails in January 2026...');
try {
  const script4 = `
    set startDate to date "2026-01-01"
    set endDate to date "2026-01-31"
    
    tell application "Mail"
      set matchCount to 0
      set allMessages to messages of inbox
      
      repeat with msg in allMessages
        set msgDate to date received of msg
        
        if msgDate ≥ startDate and msgDate ≤ endDate then
          set msgSubject to subject of msg
          if msgSubject contains "invoice" then
            set matchCount to matchCount + 1
          end if
        end if
      end repeat
      
      return matchCount
    end tell
  `;
  const result4 = execSync(`osascript -e '${script4.replace(/'/g, "'\\''")}'`, { 
    encoding: 'utf-8',
    maxBuffer: 10 * 1024 * 1024
  });
  console.log(`✅ Found ${result4.trim()} invoice emails in January 2026\n`);
} catch (error) {
  console.log('❌ Failed to search January 2026\n');
  console.error(error);
}

// Test 5: Check current month (February 2026)
console.log('Test 5: Checking emails in February 2026...');
try {
  const script5 = `
    set startDate to date "2026-02-01"
    set endDate to date "2026-02-28"
    
    tell application "Mail"
      set matchCount to 0
      set allMessages to messages of inbox
      
      repeat with msg in allMessages
        set msgDate to date received of msg
        
        if msgDate ≥ startDate and msgDate ≤ endDate then
          set msgSubject to subject of msg
          if msgSubject contains "invoice" then
            set matchCount to matchCount + 1
          end if
        end if
      end repeat
      
      return matchCount
    end tell
  `;
  const result5 = execSync(`osascript -e '${script5.replace(/'/g, "'\\''")}'`, { 
    encoding: 'utf-8',
    maxBuffer: 10 * 1024 * 1024
  });
  console.log(`✅ Found ${result5.trim()} invoice emails in February 2026\n`);
} catch (error) {
  console.log('❌ Failed to search February 2026\n');
  console.error(error);
}

console.log('=== Test Complete ===');
console.log('\nIf you see invoices in Test 2 but not in Test 4/5,');
console.log('it means your invoices are from different months.');
console.log('\nRun with: npm run test-search');

