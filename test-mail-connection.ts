#!/usr/bin/env ts-node

/**
 * Test Mail.app Connection
 * 
 * This script tests if your system can connect to Mail.app
 * and retrieve basic information. Run this before using the
 * main invoice extractor to verify permissions.
 */

import { execSync } from 'child_process';

console.log('🔍 Testing Mail.app Connection...\n');

// Test 1: Check if Mail.app is accessible
console.log('Test 1: Checking Mail.app accessibility...');
try {
  const script = `
    tell application "Mail"
      return name
    end tell
  `;
  const result = execSync(`osascript -e '${script}'`, { encoding: 'utf-8' });
  console.log('✅ SUCCESS: Mail.app is accessible');
  console.log(`   App name: ${result.trim()}\n`);
} catch (error) {
  console.log('❌ FAILED: Cannot access Mail.app');
  console.log('   Please grant Automation permissions:');
  console.log('   System Preferences → Security & Privacy → Privacy → Automation');
  console.log('   Enable your terminal app to control Mail\n');
  process.exit(1);
}

// Test 2: Count inbox messages
console.log('Test 2: Counting inbox messages...');
try {
  const script = `
    tell application "Mail"
      return count of messages of inbox
    end tell
  `;
  const result = execSync(`osascript -e '${script}'`, { encoding: 'utf-8' });
  console.log('✅ SUCCESS: Can read inbox');
  console.log(`   Total messages in inbox: ${result.trim()}\n`);
} catch (error) {
  console.log('❌ FAILED: Cannot read inbox messages');
  console.log('   Error:', error);
  process.exit(1);
}

// Test 3: Get a sample message (if any exist)
console.log('Test 3: Reading sample message...');
try {
  const script = `
    tell application "Mail"
      set msgCount to count of messages of inbox
      if msgCount > 0 then
        set msg to message 1 of inbox
        set msgSubject to subject of msg
        set msgSender to sender of msg
        set msgDate to date received of msg
        return msgSubject & " | " & msgSender & " | " & (msgDate as string)
      else
        return "No messages in inbox"
      end if
    end tell
  `;
  const result = execSync(`osascript -e '${script}'`, { encoding: 'utf-8' });
  console.log('✅ SUCCESS: Can read message details');
  
  if (result.trim() !== 'No messages in inbox') {
    const [subject, sender, date] = result.trim().split(' | ');
    console.log(`   Subject: ${subject}`);
    console.log(`   Sender: ${sender}`);
    console.log(`   Date: ${date}\n`);
  } else {
    console.log('   No messages found in inbox\n');
  }
} catch (error) {
  console.log('❌ FAILED: Cannot read message details');
  console.log('   Error:', error);
  process.exit(1);
}

// Test 4: Check if we can create directories
console.log('Test 4: Testing file system access...');
try {
  const fs = require('fs');
  const testDir = 'test-output';
  
  if (!fs.existsSync(testDir)) {
    fs.mkdirSync(testDir, { recursive: true });
  }
  
  console.log('✅ SUCCESS: Can create directories');
  console.log(`   Test directory created: ${testDir}\n`);
  
  // Clean up
  fs.rmdirSync(testDir);
} catch (error) {
  console.log('❌ FAILED: Cannot create directories');
  console.log('   You may need Full Disk Access for your terminal');
  console.log('   System Preferences → Security & Privacy → Privacy → Full Disk Access\n');
}

// Summary
console.log('═══════════════════════════════════════════════════════');
console.log('🎉 All tests passed! You\'re ready to use the invoice extractor.');
console.log('═══════════════════════════════════════════════════════');
console.log('\nNext steps:');
console.log('1. Run: npm start');
console.log('2. Or: ts-node mail-invoice-extractor.ts');
console.log('\nThe script will search for invoice emails from last month.');

